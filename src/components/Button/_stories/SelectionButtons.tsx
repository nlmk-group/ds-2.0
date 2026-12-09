import React, { useState } from 'react';

import { Box, Button, IconAddPlusOutlined24 } from '@components/index';

import styles from './SelectionButtons.module.scss';

export default function SelectionButtons() {
  const [count, setCount] = useState(0);
  return (
    <Box className={styles.actions} gap={8} flexWrap="wrap">
      <Button
        type="button"
        startIcon={<IconAddPlusOutlined24 />}
        endBadge={String(count)}
        onClick={() => setCount(previous => previous + 1)}
      >
        Добавить позицию
      </Button>
      <Button type="button" variant="secondary" disabled={count === 0} onClick={() => setCount(0)}>
        Сбросить
      </Button>
    </Box>
  );
}
