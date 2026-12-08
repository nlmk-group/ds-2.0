import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Button from '@components/Button';
import Grid from '@components/Grid';
import Typography from '@components/Typography';

import styles from './Responsive.module.scss';

function ResponsiveExample({ label }: { label: string }) {
  const [clicks, setClicks] = useState(0);

  return (
    <section className={styles.example} aria-label="Адаптивная сетка">
      <Typography variant="Heading3">Адаптивный Grid</Typography>
      <Typography variant="Body2-Medium">
        Desktop: 3 колонки · Tablet: 2 · Mobile: 1. Используются breakpoints компонента Grid.
      </Typography>
      <Grid container gap={16}>
        {['Производство', 'Качество', 'Отгрузка'].map(title => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={title}>
            <article className={styles.card} data-responsive-card>
              <Typography variant="Heading3">{title}</Typography>
              <Typography variant="Body2-Medium">Содержимое перестраивается по реальной ширине Canvas.</Typography>
              <Button onClick={() => setClicks(count => count + 1)}>{label}</Button>
            </article>
          </Grid>
        ))}
      </Grid>
      <Typography variant="Body2-Medium" role="status">Нажатий: {clicks}</Typography>
    </section>
  );
}

const meta = {
  title: 'Components/Grid/Responsive Preview',
  component: ResponsiveExample,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { label: 'Открыть' },
  argTypes: { label: { control: 'text' } }
} satisfies Meta<typeof ResponsiveExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AdaptiveGrid: Story = { name: 'Адаптивная сетка' };
