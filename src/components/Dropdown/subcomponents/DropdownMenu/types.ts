import { ReactNode } from 'react';

/**
 * Интерфейс пропсов для компонента DropdownMenu
 */
export interface IDropdownMenuProps {
  /** Элементы, которые будут отображаться в меню */
  id?: string;
  children: ReactNode;
}
