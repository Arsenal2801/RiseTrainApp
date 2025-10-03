export interface Challenge {
  id: string;
  type: 'fisico' | 'mental' | 'combinado';
  description: string;
  completed: boolean;
}
