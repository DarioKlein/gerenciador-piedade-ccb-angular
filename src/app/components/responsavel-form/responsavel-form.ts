import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormsModule,
} from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { InputMask } from 'primeng/inputmask';
import { CommonModule } from '@angular/common';
import { ResponsaveisService } from '../../services/responsaveis';
import { Setores } from '../../services/setores';
import { Setor } from '../../types/setor';
import { forkJoin } from 'rxjs';
import { Responsavel } from '../../types/responsavel';

@Component({
  selector: 'app-responsavel-form',
  imports: [ReactiveFormsModule, FormsModule, SelectModule, InputMask, CommonModule],
  templateUrl: './responsavel-form.html',
})
export class ResponsavelForm implements OnInit {
  @Input() responsavel: Responsavel | null = null;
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
    const funcaoSelecionada = this.responsavel
      ? this.opcoesNovaFuncao.find((opt) => opt.value === this.responsavel?.tipo) ?? null
      : null;

    this.responsavelForm = new FormGroup({
      nome: new FormControl(this.responsavel?.nome ?? '', Validators.required),
      tipo: new FormControl(funcaoSelecionada, Validators.required),
      contato: new FormControl(this.responsavel?.contato ?? '', [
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
        checked: this.responsavel
          ? (s.responsaveis || []).some((r) => r.id === this.responsavel?.id)
          : false,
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

    const data: any = {
      nome: value.nome,
      tipo: value.tipo.value,
      contato: contatoApenasNumeros,
    };

    if (this.responsavel) {
      data.id = this.responsavel.id;
    }

    const setoresSelecionados = this.setoresChecklist.filter((s) => s.checked).map((s) => s.id);

    if (this.responsavel) {
      const id = this.responsavel.id;
      this.responsaveisService.updateResponsavel(id, data).subscribe({
        next: () => {
          const setoresAnteriores = this.setores().filter((s) =>
            (s.responsaveis || []).some((r) => r.id === id)
          ).map((s) => s.id!);

          const aVincular = setoresSelecionados.filter((sid) => !setoresAnteriores.includes(sid));
          const aDesvincular = setoresAnteriores.filter((sid) => !setoresSelecionados.includes(sid));

          const operacoes = [
            ...aVincular.map((setorId) => this.setoresService.vinculaResponsavel(setorId, id)),
            ...aDesvincular.map((setorId) => this.setoresService.desvinculaResponsavel(setorId, id)),
          ];

          if (operacoes.length === 0) {
            this.save.emit();
            this.resetForm();
            return;
          }

          forkJoin(operacoes).subscribe({
            next: () => {
              this.save.emit();
              this.resetForm();
            },
            error: (err) => console.error(err),
          });
        },
        error: (err) => {
          console.error(err);
          if (err.status === 409) {
            this.contato?.setErrors({ duplicate: true });
          }
        },
      });
    } else {
      this.responsaveisService.createResponsavel(data).subscribe({
        next: ({ id }) => {
          if (setoresSelecionados.length === 0) {
            this.save.emit();
            this.resetForm();
            return;
          }

          const vinculos = setoresSelecionados.map((setor_id) =>
            this.setoresService.vinculaResponsavel(setor_id, id)
          );

          forkJoin(vinculos).subscribe({
            next: () => {
              this.save.emit();
              this.resetForm();
            },
            error: (err) => console.error(err),
          });
        },
        error: (err) => {
          console.error(err);
          if (err.status === 409) {
            this.contato?.setErrors({ duplicate: true });
          }
        },
      });
    }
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
