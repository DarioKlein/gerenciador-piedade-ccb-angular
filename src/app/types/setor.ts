import { Responsavel } from './responsavel';

export type SetorTipo = 'setor' | 'distrito';

export interface Setor {
  id?: number;
  nome: string;
  tipo: SetorTipo;
  responsaveis?: Responsavel[];
}
