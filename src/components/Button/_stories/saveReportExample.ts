export const saveReportExample = `import { useEffect, useState } from 'react';
import { Box, Button, Typography } from '@nlmk/ds-2.0';
import { IconArticleOutlined24, IconDoneCheckOutlined24 } from '@nlmk/ds-2.0';

export default () => {
  const [state, setState] = useState('draft');
  const saving = state === 'saving';
  const saved = state === 'saved';

  useEffect(() => {
    if (!saving) return;
    // Таймер имитирует ответ сервера.
    const timer = setTimeout(() => setState('saved'), 1800);
    return () => clearTimeout(timer);
  }, [saving]);

  return (
    <Box flexDirection="column" gap={20} p={20}
      width="100%" maxWidth={360} borderRadius={12}
      background="var(--steel-10)" border="1px solid var(--steel-30)"
      st={{ boxSizing: 'border-box', margin: 'auto' }}>
      <Box alignItems="center" gap={12}>
        <Box p={10} borderRadius={10} aria-hidden="true"
          background="var(--brand-sapphire-10)" color="var(--brand-sapphire-60)">
          <IconArticleOutlined24 />
        </Box>
        <Box flexDirection="column" gap={4}>
          <Typography variant="Body1-Bold">Сменный отчёт</Typography>
          <Typography role="status" variant="Body2" color="var(--steel-70)">
            {saving ? 'Сохраняем отчёт…' : saved ? 'Отчёт сохранён' : 'Черновик'}
          </Typography>
        </Box>
      </Box>
      <Button type="button" loading={saving}
        onClick={() => setState('saving')}
        style={{ width: '100%' }}
        color={saved ? 'success' : 'brand'}
        startIcon={saved && <IconDoneCheckOutlined24 />}>
        {saved ? 'Сохранить ещё раз' : 'Сохранить отчёт'}
      </Button>
    </Box>
  );
};`;
