import React, { FC, PropsWithChildren, useEffect, useState } from 'react';

import Tooltip from '@components/Tooltip';
import { ETooltipPlacementType } from '@components/Tooltip/enums';
import Typography from '@components/Typography';
import { copyToClipboard } from '@components/utils/copyToClipboard';

interface ICopyWrapper extends PropsWithChildren {
  copy: string;
  placement?: `${ETooltipPlacementType}`;
}

export const CopyWrapper: FC<ICopyWrapper> = ({ copy, children, placement = 'top' }) => {
  const [isCopy, setCopy] = useState(false);

  useEffect(() => {
    if (!isCopy) return;
    const timer = window.setTimeout(() => setCopy(false), 1000);
    return () => window.clearTimeout(timer);
  }, [isCopy]);

  const onClick = () => {
    if (isCopy) return;
    copyToClipboard(copy, () => setCopy(true));
  };

  return (
    <Tooltip
      render={<Typography variant="Body2-Bold">{isCopy ? 'Скопировано в буфер обмена' : 'Копировать'}</Typography>}
      placement={placement}
    >
      <div onClick={onClick}>{children}</div>
    </Tooltip>
  );
};
