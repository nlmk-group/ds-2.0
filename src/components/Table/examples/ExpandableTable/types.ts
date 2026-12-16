import { ECellStatus } from '@components/Table/Cell/types';

export interface IExpandableData {
  batch: string;
  name: string;
  weight: number;
  status: ECellStatus;
  note: string;
}
