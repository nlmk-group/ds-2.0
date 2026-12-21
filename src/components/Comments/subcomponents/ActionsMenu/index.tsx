import React from 'react';

import { IComment, ICommentActionProps } from '@components/Comments/types';
import Dropdown from '@components/Dropdown';
import DropdownMenuItem from '@components/Dropdown/subcomponents/DropdownMenuItem';
import IconMoreVertDotsFilled24 from '@components/Icon/IconsDirectory/System/MoreVertDotsFilled/24';
import StaticIcon from '@components/Icon/StaticIcon';

interface ActionsMenuProps {
  comment: IComment;
  builtInEdit?: boolean;
  builtInDelete?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  actions?: ICommentActionProps[];
}

export const ActionsMenu = ({
  comment,
  builtInEdit = false,
  builtInDelete = false,
  onEdit,
  onDelete,
  actions = []
}: ActionsMenuProps) => {
  const hasActions = builtInEdit || builtInDelete || actions.length > 0;

  if (!hasActions) {
    return null;
  }

  return (
    <Dropdown
      aria-label="Действия с комментарием"
      iconButton={<StaticIcon glyph={IconMoreVertDotsFilled24} />}
      menuStyle={{ minWidth: '160px' }}
      variant="secondary"
      color="ghost"
      size="m"
      withPortal
    >
      {builtInEdit && (
        <DropdownMenuItem onClick={onEdit} value="edit">
          Редактировать
        </DropdownMenuItem>
      )}

      {builtInDelete && (
        <DropdownMenuItem onClick={onDelete} value="delete">
          Удалить
        </DropdownMenuItem>
      )}

      {actions.map(action => (
        <DropdownMenuItem
          key={action.value}
          value={action.value}
          disabled={action.disabled}
          onClick={() => action.onClick(comment.id)}
        >
          {action.label}
        </DropdownMenuItem>
      ))}
    </Dropdown>
  );
};
