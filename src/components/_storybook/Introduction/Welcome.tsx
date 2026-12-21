import React, { FC } from 'react';

import CopyCodeButton from '@components/_storybook/Stories/components/CopyCodeButton';
import { usePreviewTheme } from '@components/_storybook/Stories/usePreviewTheme';
import Card from '@components/Card';
import IconBunkerOutlined24 from '@components/Icon/IconsDirectory/Metallurgy/BunkerOutlined/24';
import IconCraneOutlined24 from '@components/Icon/IconsDirectory/Metallurgy/CraneOutlined/24';
import IconHelmetOutlined24 from '@components/Icon/IconsDirectory/Metallurgy/HelmetOutlined/24';
import IconKovsh24 from '@components/Icon/IconsDirectory/Metallurgy/Kovsh/24';
import IconListSheets24 from '@components/Icon/IconsDirectory/Metallurgy/ListSheets/24';
import IconMetalOutlined24 from '@components/Icon/IconsDirectory/Metallurgy/MetalOutlined/24';
import IconPechivtoOutlined24 from '@components/Icon/IconsDirectory/Metallurgy/PechivtoOutlined/24';
import IconProkat24 from '@components/Icon/IconsDirectory/Metallurgy/Prokat/24';
import IconTackleCrane24 from '@components/Icon/IconsDirectory/Metallurgy/TackleCrane/24';
import IconArrowUpRightOutlined24 from '@components/Icon/IconsDirectory/System/ArrowUpRightOutlined/24';
import { FigmaLogoSvgIcon, GitHubSvgIcon, StarSvgIcon, WebSvgIcon } from '@components/Icon/IconsInternal';
import Link from '@components/Link';
import Typography from '@components/Typography';
// Версия пакета хранится за пределами rootDir.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { version } from '@root/package.json';
import { navigate } from '@storybook/addon-links';
import clsx from 'clsx';
import { colors, componentImports, firstExample, iconCount, styleImports } from 'virtual:nlmk-welcome';

import styles from './Welcome.module.scss';
import buttonStyles from '@components/Button/Button.module.scss';

const icons = [
  IconBunkerOutlined24,
  IconCraneOutlined24,
  IconListSheets24,
  IconMetalOutlined24,
  IconHelmetOutlined24,
  IconKovsh24,
  IconProkat24,
  IconTackleCrane24,
  IconPechivtoOutlined24
];

const resources = [
  { label: 'NPM', href: 'https://www.npmjs.com/package/@nlmk/ds-2.0', icon: StarSvgIcon },
  { label: 'GitHub', href: 'https://github.com/nlmk-group/ds-2.0', icon: GitHubSvgIcon },
  { label: 'Сайт дизайн-системы', href: 'https://ds.nlmk.com/', icon: WebSvgIcon },
  {
    label: 'Figma',
    href: 'https://www.figma.com/@nlmk',
    icon: FigmaLogoSvgIcon
  }
];

function CodeSample({ tokens, label }: { tokens: typeof styleImports; label: string }) {
  const theme = colors[usePreviewTheme()];
  const code = tokens.map(token => token.text).join('');
  const lines = code.split('\n').map((_, index) => index + 1);
  return (
    <div className={styles.imports} style={{ backgroundColor: theme.background }}>
      <span aria-hidden="true" className={styles.numbers}>
        {lines.join('\n')}
      </span>
      <code className={styles.code}>
        {tokens.map(({ text, type }, index) => (
          <span key={index} data-token={type} style={{ color: theme[type] ?? theme.plain }}>
            {text}
          </span>
        ))}
      </code>
      <CopyCodeButton code={code} label={label} />
    </div>
  );
}

const FooterSection: FC<{
  title: string;
  description: string | JSX.Element;
}> = ({ title, description }) => (
  <Card className={styles['footer-section']}>
    <Typography className={styles['footer-header']} variant="Heading4">
      {title}
    </Typography>
    {description}
  </Card>
);

export const Footer: FC = () => {
  return (
    <div className={styles.footer}>
      <Card className={clsx(styles['footer-section'], styles.setup)}>
        <div>
          <Typography className={styles['footer-header']} variant="Heading4">
            1. Установите пакет
          </Typography>
          <Typography variant="Body1">В корне проекта выполните одну из команд.</Typography>
          <ul className={styles.npm}>
            {['npm install', 'yarn add', 'pnpm add'].map(command => (
              <li key={command}>
                <CopyCodeButton code={`${command} @nlmk/ds-2.0`} label="Копировать команду" copiedLabel="Скопировано">
                  <code className={styles.code}>
                    <b className={styles.command}>{command}</b> @nlmk/ds-2.0
                  </code>
                </CopyCodeButton>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Typography className={styles['footer-header']} variant="Heading4">
            2. Подключите стили и шрифт
          </Typography>
          <Typography variant="Body1">
            Добавьте оба импорта один раз в <code>main.tsx</code>. Первый задаёт стили, второй подключает PT Root UI из
            пакета. Если в проекте уже есть PT Root UI с начертаниями 400, 500 и 700, оставьте только первый импорт.
          </Typography>
          <CodeSample tokens={styleImports} label="Копировать импорты" />
        </div>
        <div className={styles.example}>
          <Typography className={styles['footer-header']} variant="Heading4">
            3. Проверьте подключение
          </Typography>
          <Typography variant="Body1">
            Попробуйте этот пример в <code>App.tsx</code>. При нажатии на кнопку появится сообщение «Готово».
          </Typography>
          <CodeSample tokens={firstExample} label="Копировать пример" />
          <Typography variant="Body1">
            В меню Components откройте Info, чтобы посмотреть код, или Stories, чтобы изменить свойства компонента.
          </Typography>
          <Link href="./?path=/docs/components-button-info--docs" target="_blank">
            Примеры и свойства Button
          </Link>
        </div>
        <div className={styles.example}>
          <Typography className={styles['footer-header']} variant="Heading4">
            4. Импортируйте компоненты
          </Typography>
          <Typography variant="Body1">
            Начните с импорта из <code>@nlmk/ds-2.0</code>, как в примере выше. Компоненты также можно импортировать по
            отдельным путям. Оба способа можно сочетать.
          </Typography>
          <CodeSample tokens={componentImports} label="Копировать импорт компонентов" />
          <Typography variant="Body1">
            Если используете только отдельные пути, <code>main.css</code> из шага 2 обязателен.
          </Typography>
          <Typography variant="Body1">
            Известные заранее иконки импортируйте по имени из <code>@nlmk/ds-2.0</code>, для ограниченного набора
            используйте <code>createIconSet</code>, а для произвольного имени — <code>Icon</code>.
          </Typography>
        </div>
      </Card>
      <FooterSection
        title={`Версия ${version}`}
        description={
          <>
            <Typography variant="Body1">Что изменилось в компонентах и какие ошибки исправлены.</Typography>
            <Link href="./?path=/docs/introduction-changelog--docs" target="_blank">
              История изменений
            </Link>
          </>
        }
      />
      <FooterSection
        title="Как внести изменения"
        description={
          <>
            <Typography variant="Body1">
              Как подготовить компонент, добавить тесты и отправить код на проверку.
            </Typography>
            <Link href="./?path=/docs/introduction-contributing--docs" target="_blank">
              Руководство для разработчиков
            </Link>
          </>
        }
      />
    </div>
  );
};

function openDocs(event: React.MouseEvent<HTMLAnchorElement>) {
  if (window.parent === window || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const storyId = new URL(event.currentTarget.href).searchParams.get('path')?.split('/').pop();
  if (storyId) {
    event.preventDefault();
    navigate({ storyId });
  }
}

export const WelcomePage = () => (
  <header className={styles.banner}>
    <div className={styles.hero}>
      <div className={styles.coil} aria-hidden="true" />
      <div className={styles.version}>
        <img src="img/logo.svg" alt="" width={64} height={35} />
        <code>@nlmk/ds-2.0 · v{version}</code>
      </div>
      <h1>Дизайн-система НЛМК</h1>
      <p>
        Компоненты для цехов и офисов.
        <br />
        React 18 (с версии 18.2) и React&nbsp;19.
      </p>
      <nav className={styles.resources} aria-label="Ресурсы дизайн-системы">
        {resources.map(({ label, icon: Icon, href }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={buttonStyles.button}>
            <Icon />
            {label}
          </a>
        ))}
      </nav>
    </div>
    <a className={styles.feature} href="./?path=/docs/components-icon-info--docs" target="_parent" onClick={openDocs}>
      <strong>{iconCount} иконок</strong>
      Открыть каталог
      <div className={styles.glyphs} aria-hidden="true">
        {icons.map((Icon, index) => (
          <span key={index}>
            <Icon />
          </span>
        ))}
      </div>
      <IconArrowUpRightOutlined24 />
    </a>
    <a className={styles.feature} href="./?path=/docs/introduction-colors--docs" target="_parent" onClick={openDocs}>
      <strong>2 палитры</strong>
      Сравнить цвета
      <div className={styles.swatches} aria-hidden="true">
        {['violet', 'blueberry', 'sky', 'green', 'yellow', 'orange', 'red'].map(color => (
          <i key={color} style={{ backgroundColor: `var(--spectrum-${color}-50)` }} />
        ))}
      </div>
      <IconArrowUpRightOutlined24 />
    </a>
  </header>
);
