import { Component, computed, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { CheckboxModule } from 'primeng/checkbox';
import {
  LucideAngularModule,
  Plus,
  Users,
  Search,
  ChevronDown,
  Pencil,
  Trash2,
  Phone,
  MapPin,
  Venus,
  Mars,
  BookOpen,
} from 'lucide-angular';
import { Responsavel } from '../../../types/responsavel';
import { ResponsaveisService } from '../../../services/responsaveis';
import { Setor } from '../../../types/setor';
import { Setores } from '../../../services/setores';
import { ResponsavelForm } from '../../responsavel-form/responsavel-form';

@Component({
  selector: 'app-responsaveis',
  imports: [
    LucideAngularModule,
    SelectModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    DialogModule,
    CheckboxModule,
    FormsModule,
    ResponsavelForm,
  ],
  templateUrl: './responsaveis.html',
  styleUrl: './responsaveis.css',
})
export class Responsaveis implements OnInit {
  readonly Plus = Plus;
  readonly Users = Users;
  readonly Search = Search;
  readonly ChevronDown = ChevronDown;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;
  readonly Phone = Phone;
  readonly MapPin = MapPin;
  readonly Venus = Venus;
  readonly Mars = Mars;
  readonly BookOpen = BookOpen;

  allResponsaveis = signal<Responsavel[]>([]);
  responsaveis = signal<Responsavel[]>([]);
  setores = signal<Setor[]>([]);
  filtroSetor = signal<string | null>(null);
  filtroFuncao = signal<string | null>(null);
  busca = signal('');

  funcoes = [
    { label: 'Ambos os Ministérios', value: null },
    { label: 'Diácono', value: 'diacono' },
    { label: 'Irmãs da Piedade', value: 'iop' },
  ];

  constructor(
    private responsaveisService: ResponsaveisService,
    private setoresService: Setores,
  ) {}

  ngOnInit(): void {
    this.loadResponsaveis();

    this.setoresService.setores$.subscribe((data) => {
      this.setores.set(data);
    });
  }

  loadResponsaveis() {
    this.responsaveisService.getAllResponsaveis().subscribe((data) => {
      this.allResponsaveis.set(data);
      this.responsaveis.set(data);
    });
  }

  responsavelParaEditar = signal<Responsavel | null>(null);
  responsavelParaExcluir = signal<Responsavel | null>(null);

  private options = computed(() =>
    this.setores().map((setor) => ({
      label: setor.nome,
      value: setor.id,
    })),
  );

  setoresOptions = computed(() => [{ label: 'Todos os setores', value: null }, ...this.options()]);

  displayDialog = signal(false);
  displayDeleteDialog = signal(false);

  openDialog(responsavel?: Responsavel) {
    this.displayDialog.set(true);
    this.responsavelParaEditar.set(responsavel ?? null);
  }

  closeDialog() {
    this.displayDialog.set(false);
    this.responsavelParaEditar.set(null);
  }

  openDeleteDialog(responsavel: Responsavel) {
    this.responsavelParaExcluir.set(responsavel);
    this.displayDeleteDialog.set(true);
  }

  closeDeleteDialog() {
    this.displayDeleteDialog.set(false);
    this.responsavelParaExcluir.set(null);
  }

  confirmarExclusao() {
    const responsavel = this.responsavelParaExcluir();
    if (!responsavel || responsavel.id === undefined) return;

    this.responsaveisService.deleteResponsavel(responsavel.id).subscribe({
      next: () => {
        this.closeDeleteDialog();
        this.loadResponsaveis();
      },
      error: (err) => console.error(err),
    });
  }

  search(e: Event) {
    const target = e.target as HTMLInputElement;
    this.busca.set(target.value.toLowerCase());
  }

  filterBySetor(data: { label: string; value: number }) {
    if (data.label === 'Todos os setores') {
      this.filtroSetor.set(null);
      return;
    }
    this.filtroSetor.set(data.label);
  }

  filterByFuncao(data: { label: string; value: string }) {
    if (data.label === 'Ambos os Ministérios') {
      this.filtroFuncao.set(null);
      return;
    }
    this.filtroFuncao.set(data.value);
  }

  responsaveisFiltrados = computed(() => {
    let lista = this.allResponsaveis();

    const setor = this.filtroSetor();
    const funcao = this.filtroFuncao();
    const busca = this.busca();

    if (setor) {
      const setoresFiltrados = this.setores().filter((s) => s.nome === setor);

      lista = setoresFiltrados.flatMap((s) => s.responsaveis ?? []);
    }

    if (funcao) {
      lista = lista.filter((r) => r.tipo === funcao);
    }

    if (busca) {
      lista = lista.filter((r) => r.nome?.toLowerCase().includes(busca));
    }

    return lista;
  });
}
