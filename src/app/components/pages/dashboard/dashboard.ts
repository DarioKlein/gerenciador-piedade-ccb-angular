import { Component, OnInit, signal } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { SelectModule } from 'primeng/select';
import {
  LucideAngularModule,
  Plus,
  MapPin,
  House,
  Users,
  ChessQueen,
  ChevronRight,
} from 'lucide-angular';
import { Setor } from '../../../types/setor';
import { Setores } from '../../../services/setores';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Bairro } from '../../../types/bairro';
import { Bairros } from '../../../services/bairros';
import { Familias } from '../../../services/familias';
import { Familia } from '../../../types/familia';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [LucideAngularModule, DialogModule, SelectModule, ReactiveFormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  readonly Plus = Plus;
  readonly MapPin = MapPin;
  readonly Home = House;
  readonly Users = Users;
  readonly ChessQueen = ChessQueen;
  readonly ChevronRight = ChevronRight;

  newSetorForm!: FormGroup;
  submitted = false;

  setores = signal<Setor[]>([]);
  bairros = signal<Bairro[]>([]);
  familias = signal<Familia[]>([]);

  displayDialog = signal(false);

  opcoesTipo = [
    { label: 'Setor de Cândido Mota', value: 'setor' },
    { label: 'Distrito', value: 'distrito' },
  ];

  constructor(
    private setoresService: Setores,
    private bairrosService: Bairros,
    private familiasService: Familias,
  ) {}

  ngOnInit(): void {
    this.setoresService.setores$.subscribe((data) => {
      this.setores.set(data);
    });

    this.bairrosService.getAllBairros().subscribe((data) => {
      this.bairros.set(data);
    });

    this.familiasService.getAllFamilias().subscribe((data) => {
      this.familias.set(data);
    });

    this.newSetorForm = new FormGroup({
      nome: new FormControl('', Validators.required),
      tipo: new FormControl('', Validators.required),
    });
  }

  openDialog() {
    this.displayDialog.set(true);
  }

  closeDialog() {
    this.displayDialog.set(false);
    this.submitted = false;
    this.newSetorForm.reset();
  }

  get nome() {
    return this.newSetorForm.get('nome');
  }

  get tipo() {
    return this.newSetorForm.get('tipo');
  }

  async submit() {
    this.submitted = true;

    if (this.newSetorForm.invalid) {
      return;
    }

    const data: Setor = {
      nome: this.nome?.value,
      tipo: this.tipo?.value === 'setor' ? 'setor' : 'distrito',
    };

    await this.setoresService.createSetor(data).subscribe(() => {
      this.closeDialog();
      this.submitted = false;
    });
  }
}
