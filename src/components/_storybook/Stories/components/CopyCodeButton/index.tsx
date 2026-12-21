import React, { FC, useEffect, useState } from 'react';

import Button from '@components/Button';
import IconContentCopyOutlined16 from '@components/Icon/IconsDirectory/System/ContentCopyOutlined/16';
import IconContentCopyOutlined24 from '@components/Icon/IconsDirectory/System/ContentCopyOutlined/24';
import IconDoneCheckOutlined16 from '@components/Icon/IconsDirectory/System/DoneCheckOutlined/16';
import IconDoneCheckOutlined24 from '@components/Icon/IconsDirectory/System/DoneCheckOutlined/24';
import Tooltip from '@components/Tooltip';
import Typography from '@components/Typography';
import { copyToClipboard as copyUtils } from '@components/utils/copyToClipboard';

const CopyCodeButton: FC<{ code: string; label?: string; copiedLabel?: string; children?: React.ReactNode }> = ({
  code,
  label = 'Копировать код',
  copiedLabel = 'Код скопирован',
  children
}) => {
  const [copies, setCopies] = useState(0);
  const isCopied = copies > 0;
  const actionLabel = isCopied ? copiedLabel : label;
  const CommandIcon = isCopied ? IconDoneCheckOutlined16 : IconContentCopyOutlined16;
  const ToolbarIcon = isCopied ? IconDoneCheckOutlined24 : IconContentCopyOutlined24;

  useEffect(() => {
    if (!isCopied) return;
    const timer = window.setTimeout(() => setCopies(0), 2000);
    return () => window.clearTimeout(timer);
  }, [copies, isCopied]);

  return (
    <Tooltip render={<Typography variant="Body2-Bold">{actionLabel}</Typography>}>
      <Button
        type="button"
        color={children ? 'grey' : 'ghost'}
        variant={children ? 'secondary' : 'primary'}
        size={children ? 's' : 'm'}
        aria-label={children ? `${actionLabel}: ${code}` : actionLabel}
        iconButton={children ? undefined : <ToolbarIcon />}
        endIcon={children ? <CommandIcon /> : undefined}
        onClick={() => copyUtils(code, () => setCopies(count => count + 1))}
      >
        {children}
      </Button>
    </Tooltip>
  );
};

export default CopyCodeButton;
