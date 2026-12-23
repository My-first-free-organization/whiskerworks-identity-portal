export interface Identity {
  id: string;
  createdAt: Date;
  status: 'active' | 'archived';
}
