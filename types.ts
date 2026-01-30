
export enum PlanType {
  GRATIS = 'GRÁTIS',
  BRONZE = 'BRONZE',
  PRATA = 'PRATA',
  OURO = 'OURO'
}

export enum StatusType {
  ATIVO = 'Ativo',
  PENDENTE = 'Pendente',
  ATRASADO = 'Atrasado',
  CANCELADO = 'Cancelado',
  PAUSADO = 'Pausado'
}

export interface Commerce {
  id: string;
  name: string;
  category: string;
  neighborhood: string;
  plan: PlanType;
  status: StatusType;
  whatsapp: string;
  entryDate: string;
  expirationDate: string;
  link?: string;
}

export interface TVFrame {
  id: string;
  type: 'principal' | 'menor';
  duration: number;
  contentUrl?: string;
  link?: string;
}

export interface TVSession {
  id: string;
  frames: TVFrame[];
}
