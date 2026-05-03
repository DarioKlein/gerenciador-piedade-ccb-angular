export type ResponsavelTipo = 'diacono' | 'iop';

export interface Responsavel {
  id: number;
  nome: string;
  tipo: ResponsavelTipo;
  contato: string | null;
}

export interface CreateResponsavel {
  nome: string;
  tipo: ResponsavelTipo;
  contato: string;
}
