import React from 'react';

import IconInProcessFilled16 from '@components/Icon/IconsDirectory/MES/InProcessFilled/16';
import IconInProcessFilled24 from '@components/Icon/IconsDirectory/MES/InProcessFilled/24';
import IconInProcessOutlined16 from '@components/Icon/IconsDirectory/MES/InProcessOutlined/16';
import IconInProcessOutlined24 from '@components/Icon/IconsDirectory/MES/InProcessOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import type { TContainerSize } from '@components/Icon/types';

import styles from './Status.module.scss';

import { solidIconColors } from './iconColors';

const glyphs = {
  16: [IconInProcessOutlined16, IconInProcessFilled16],
  24: [IconInProcessOutlined24, IconInProcessFilled24]
} as const;

export default function ProcessStatusIcon({
  containerSize = 16,
  glyphSize = 16
}: {
  containerSize?: TContainerSize;
  glyphSize?: keyof typeof glyphs;
}) {
  const [outlined, filled] = glyphs[glyphSize];

  return (
    <div className={styles['process-icon']} data-ui-status-icon>
      <span className={styles['process-icon-outline']} data-status-process-glyph="outlined" aria-hidden="true">
        <StaticIcon glyph={outlined} containerSize={containerSize} htmlColor={solidIconColors.default} />
      </span>
      <span className={styles['process-icon-filled']} data-status-process-glyph="filled" aria-hidden="true">
        <StaticIcon glyph={filled} containerSize={containerSize} htmlColor={solidIconColors.default} />
      </span>
    </div>
  );
}
