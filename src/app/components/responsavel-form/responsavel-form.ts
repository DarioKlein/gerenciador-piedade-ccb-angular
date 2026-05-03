import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormsModule,
} from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { ResponsaveisService } from '../../services/responsaveis';
import { Setores } from '../../services/setores';
import { Setor } from '../../types/setor';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-responsavel-form',
  imports: [ReactiveFormsModule, FormsModule, SelectModule, CommonModule],
  templateUrl: './responsavel-form.html',
})
export class ResponsavelForm implements OnInit {
  @Output() cancel = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();

  responsavelForm!: FormGroup;
  submitted = false;

  setores = signal<Setor[]>([]);
  setoresChecklist: { id: number; nome: string; checked: boolean }[] = [];

  opcoesNovaFuncao = [
    { label: 'Diácono', value: 'diacono' },
    { label: 'Irmã da Obra da Piedade', value: 'iop' },
  ];

  constructor(
    private responsaveisService: ResponsaveisService,
    private setoresService: Setores,
  ) {}

  ngOnInit(): void {
    this.responsavelForm = new FormGroup({
      nome: new FormControl('', Validators.required),
      tipo: new FormControl(null, Validators.required),
      contato: new FormControl('', [
        Validators.required,
        Validators.maxLength(11),
        Validators.minLength(11),
      ]),
    });

    this.setoresService.setores$.subscribe((data) => {
      this.setores.set(data);
      this.setoresChecklist = data.map((s) => ({
        id: s.id!,
        nome: s.nome,
        checked: false,
      }));
    });
  }

  get nome() {
    return this.responsavelForm.get('nome');
  }
  get tipo() {
    return this.responsavelForm.get('tipo');
  }
  get contato() {
    return this.responsavelForm.get('contato');
  }

  get selecionadosCount() {
    return this.setoresChecklist.filter((s) => s.checked).length;
  }

  submit() {
    this.submitted = true;
    if (this.responsavelForm.invalid) return;

    const value = this.responsavelForm.value;
    const contatoApenasNumeros = value.contato.replace(/\D/g, '');

    const data = {
      nome: value.nome,
      tipo: value.tipo.value,
      contato: contatoApenasNumeros,
    };

    const setoresSelecionados = this.setoresChecklist.filter((s) => s.checked).map((s) => s.id);

    this.responsaveisService.createResponsavel(data).subscribe({
      next: ({ id }) => {
        if (setoresSelecionados.length === 0) {
          this.save.emit();
          this.resetForm();
          return;
        }

        const vinculos = setoresSelecionados.map((setor_id) =>
          this.setoresService.vinculaResponsavel(setor_id, id),
        );

        forkJoin(vinculos).subscribe({
          next: () => {
            this.save.emit();
            this.resetForm();
          },
          error: (err) => console.error(err),
        });
      },
      error: (err) => console.error(err),
    });
  }

  onCancel() {
    this.cancel.emit();
    this.resetForm();
  }

  private resetForm() {
    this.responsavelForm.reset();
    this.submitted = false;
    this.setoresChecklist.forEach((s) => (s.checked = false));
  }
}
