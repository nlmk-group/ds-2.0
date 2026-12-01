export interface IVirtualizedData {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  visits: number;
  status: 'На проверке' | 'Подтверждён';
  progress: number;
  createdAt: Date;
}
