import React, { useState } from 'react';

import { Box, Button, IconAddPlusOutlined24, IconReplayOutlined24 } from './exampleComponents';

export default function SelectionButtons() {
  const [count, setCount] = useState(0);
  return (
    <Box gap={8} flexWrap="wrap">
      <Button
        type="button"
        startIcon={<IconAddPlusOutlined24 />}
        endBadge={String(count)}
        onClick={() => setCount(previous => previous + 1)}
      >
        Добавить
      </Button>
      <Button
        type="button"
        color="ghost"
        variant="secondary"
        startIcon={<IconReplayOutlined24 />}
        disabled={count === 0}
        onClick={() => setCount(0)}
      >
        Сбросить
      </Button>
    </Box>
  );
}
