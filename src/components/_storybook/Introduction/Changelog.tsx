import React from 'react';

import Badge from '@components/Badge';
import Link from '@components/Link';
import Typography from '@components/Typography';
import clsx from 'clsx';

import styles from './Welcome.module.scss';
import buttonStyles from '@components/Button/Button.module.scss';

function ReleaseItem({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <li>
      • {title}
      <ul className={styles.releaseDetails}>{children}</ul>
    </li>
  );
}

function ComponentLink({
  name,
  page = 'components-' + name.toLowerCase() + '-info--docs'
}: {
  name: string;
  page?: string;
}) {
  const mode = page.endsWith('--docs') ? 'docs' : 'story';
  return (
    <Link href={`./?path=/${mode}/${page}`} target="blank" className={styles['link-changelog']}>
      {name}
    </Link>
  );
}

export const Changelog = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.intro}>
        <div className={styles.description}>
          <Typography variant="Heading1">История изменений</Typography>
          <br />
          <a
            href="https://www.npmjs.com/package/@nlmk/ds-2.0?activeTab=versions"
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(buttonStyles.button, buttonStyles['grey-secondary'], styles['npm-button'])}
          >
            NPM
          </a>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.37.2 - <span className={styles.date}>30.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title={<ComponentLink name="DatePicker" />}>
              <li>Период за один день больше не теряет конец, если войти в поле и уйти.</li>
              <li>Такой период снова показывается одной датой, а при фокусе в поле видны обе.</li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.37.1 - <span className={styles.date}>30.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title={<ComponentLink name="DatePicker" />}>
              <li>Дата больше не пропадает из поля после ручного ввода и при изменении value снаружи.</li>
              <li>Пустое поле снова показывает только подпись. Маска __.__.____ появляется при фокусе.</li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.37.0 - <span className={styles.date}>21.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title="Сборка и импорты">
              <li>
                Исправлен tree-shaking: сборщик исключает неиспользуемые компоненты и сохраняет стили используемых.
              </li>
              <li>
                Именованные импорты из подпутей теперь доступны для всех компонентов, например{' '}
                <code>import &#123; Alert &#125; from &apos;@nlmk/ds-2.0/Alert&apos;</code>. Экспорты по умолчанию
                сохранены. Для <code>Illustration</code> используется путь <code>@nlmk/ds-2.0/Illustrations</code>. При
                использовании только отдельных импортов нужно подключить <code>@nlmk/ds-2.0/css/main.css</code> в точке
                входа приложения.
              </li>
              <li>
                Добавлен прямой импорт цветовых токенов компонентов:{' '}
                <code>@nlmk/ds-2.0/css/tokens/component-colors.css</code>.
              </li>
              <li>
                Из пакета убраны карты исходников типов (<code>.d.ts.map</code>). Декларации TypeScript (
                <code>.d.ts</code>) сохранены.
              </li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.36.0 - <span className={styles.date}>21.12.26</span>
          </Typography>
          <Badge variant="outline" color="warning">
            Breaking Changes
          </Badge>
          <ul className={styles.list}>
            <ReleaseItem title="Токены">
              <li>Удалены устаревшие CSS-файлы и legacy-токены — изменение нарушает обратную совместимость.</li>
              <li>
                Цвета Avatar, SegmentButtonGroup и предупреждений Table вынесены в{' '}
                <code>tokens/component-colors.css</code>. Файл подключается через <code>css/main.css</code> и
                сохраняется при генерации палитр.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Sidebar" />}>
              <li>
                В акцентной палитре шапка и меню отличаются по цвету от фона страницы. Обновлены цвета наведения, фокуса
                и выбранного раздела. Недоступные пункты отличаются цветом текста, иконки и фона. Изменения действуют в
                вертикальном, горизонтальном и мобильном меню.
              </li>
              <li>
                Горизонтальное меню без кнопки раскрытия остаётся доступным после выбора раздела и клика за его
                пределами.
              </li>
              <li>
                Логотипы с <code>fill=&quot;currentColor&quot;</code> наследуют белый цвет текста шапки. Обновлены
                пример с пользовательским логотипом и названия историй.
              </li>
              <li>
                На экранах уже 603 px подменю открывается вместо списка разделов. Кнопка «Назад» возвращает к списку.
                Пункты без <code>position</code> попадают в верхнюю группу. Длинные названия не перекрывают кнопки. В
                React 18 и 19 фокус не попадает в перекрытое меню.
              </li>
              <li>
                При включённой клавиатурной навигации пункты можно активировать пробелом. Текущая страница отмечена для
                экранных дикторов. Кнопки избранного доступны с клавиатуры и на сенсорных экранах.
              </li>
              <li>Если выход из профиля не задан, кнопка «Выйти» больше не вызывает вход.</li>
              <li>Исправлен отступ между иконкой и текстом у пунктов меню и кнопки сворачивания.</li>
            </ReleaseItem>
            <ReleaseItem title="Storybook">
              <li>
                Яндекс Метрика подключается только при публикации Storybook. Локальная сборка и браузерные тесты больше
                не загружают счётчик.
              </li>
              <li>
                По умолчанию выбрана акцентная палитра. Переключатель меняет цвета навигации, документации и примеров. В
                приложениях палитра по умолчанию осталась прежней.
              </li>
              <li>
                В новом баннере на главной странице можно открыть палитры и каталог иконок. В примерах подключения
                добавлены номера строк и подсветка кода, как в редакторе компонентов. На узких экранах видны все семь
                образцов цвета.
              </li>
              <li>
                На главной странице добавлены команда для pnpm, импорты стилей и шрифта, пример с{' '}
                <ComponentLink name="Button" />. Уточнено, когда можно использовать уже подключённый PT Root UI.
              </li>
              <li>
                При переходах между историями и документацией экран загрузки сохраняет выбранную палитру и показывает
                скелетон открываемой страницы.
              </li>
              <li>В редакторе примеров код и результат разделены линией, в том числе на узких экранах.</li>
              <li>
                В документации <ComponentLink name="Button" /> можно сохранить сменный отчёт и увидеть{' '}
                <ComponentLink name="Spinner" /> до завершения запроса.
              </li>
              <li>В истории изменений повышен контраст текста и ссылок, у кнопки NPM убрано подчёркивание.</li>
              <li>
                Примеры <ComponentLink name="Table" page="table-stories--docs" /> появляются сразу после загрузки
                модуля. Истории, документация и редактор примеров запрашивают иконки по мере использования. Редактор
                резервирует место под иконку до загрузки SVG. В каталоге{' '}
                <ComponentLink name="Icon" page="components-icon-stories--all-icons" /> загружаются иконки текущей
                страницы.
              </li>
              <li>
                В документации <ComponentLink name="Icon" /> уточнено, как подключить только нужные иконки.
              </li>
            </ReleaseItem>
            <ReleaseItem title="Установка и сборка">
              <li>Исправлена загрузка иконок при запуске сервера разработки Vite 8.</li>
              <li>Проверка npm-пакета загружает PT Root UI в браузере для всех трёх начертаний.</li>
              <li>Тёмная акцентная палитра на html сохраняет цвета при подключении базовой тёмной темы после неё.</li>
              <li>
                Стили <ComponentLink name="Header" /> больше не сбрасывают отступы и цвет подписей в{' '}
                <ComponentLink name="Sidebar" />.
              </li>
            </ReleaseItem>
            <ReleaseItem title="Компоненты">
              <li>
                Акцентная палитра задаёт цвета ссылок <ComponentLink name="Link" />, текста статусов, границ{' '}
                <ComponentLink name="Input" />, выбранных дат при наведении в <ComponentLink name="DatePicker" /> и
                состояний <ComponentLink name="SegmentButtonGroup" />.
              </li>
              <li>
                В тёмной теме <ComponentLink name="Table" page="table-stories--docs" /> восстановлен контраст текста в
                ячейках с предупреждением. У выбранной ячейки цвет текста сохраняется при наведении.
              </li>
              <li>
                В <ComponentLink name="Avatar" /> размера <code>3xl</code> кнопка смены фотографии появляется при
                передаче <code>onEdit</code>. Свойство <code>editLabel</code> задаёт её доступное имя. На сенсорном
                экране кнопка целиком помещается внутри фотографии.
              </li>
              <li>
                <ComponentLink name="OptionItem" page="components-simpleselect-info--docs" /> показывает подсказку из{' '}
                <code>label</code>. Свойство <code>title</code> заменяет текст, а пустая строка отключает подсказку.
              </li>
              <li>
                Полный текст подписи <ComponentLink name="Input" /> и содержимого <ComponentLink name="Status" />{' '}
                доступен при наведении, в том числе в узких полях выбора и ячейках таблицы.
              </li>
              <li>
                При открытии и закрытии <ComponentLink name="Accordion" /> между пунктами больше не просвечивает фон
                страницы.
              </li>
              <li>
                <ComponentLink name="SimpleSelect" />, <ComponentLink name="MultiSelect" /> и{' '}
                <ComponentLink name="Autocomplete" /> закрывают выпадающий список по Tab и Shift+Tab.
              </li>
              <li>
                В <ComponentLink name="Autocomplete" /> клавиатура пропускает недоступные пункты. Варианты без value
                различаются по id или подписи. При передаче null в items список очищается.
              </li>
              <li>
                <ComponentLink name="Dropdown" /> поддерживает выбор стрелками и Enter, закрытие меню команд по Escape и
                Tab, подсказку hint у пункта. Если внутри есть поля ввода, Tab переводит фокус между ними. При переходе
                к другому элементу страницы список закрывается.
              </li>
              <li>
                В <ComponentLink name="Drawer" /> кнопка закрытия остаётся на экране. В примерах{' '}
                <ComponentLink name="Table" page="table-stories--docs" />, <ComponentLink name="Tooltip" /> и при
                загрузке <ComponentLink name="DragAndDrop" /> исправлена прокрутка страницы по горизонтали на узких
                экранах.
              </li>
              <li>
                В <ComponentLink name="FilterTip" /> выбор и удаление доступны с клавиатуры по отдельности. У кнопок
                закрытия <ComponentLink name="Alert" /> и <ComponentLink name="Snackbar" /> появились доступные имена.
              </li>
              <li>
                <ComponentLink name="InputRange" /> обновляет обе подписи при изменении значений без onChange. У
                ползунков InputRange и <ComponentLink name="InputSlider" /> появились доступные имена.
              </li>
              <li>
                Кнопка <ComponentLink name="DragAndDrop" /> в режиме smallIcon открывает выбор файла. В{' '}
                <ComponentLink name="File" page="components-attachfiles-stories--attach-files-description" /> полное имя
                доступно при наведении.
              </li>
              <li>
                Кнопки с иконками в <ComponentLink name="Header" />,{' '}
                <ComponentLink name="File" page="components-attachfiles-stories--attach-files-control" />,{' '}
                <ComponentLink name="Comments" />, <ComponentLink name="Dropdown" /> и{' '}
                <ComponentLink name="NotificationGroup" /> получили доступные имена.
              </li>
              <li>
                <ComponentLink name="DragAndDrop" /> разделяет допустимые форматы запятой и пробелом в сообщении об
                ошибке.
              </li>
              <li>
                Стрелки прокрутки <ComponentLink name="Tabs" /> остаются в пределах панели. У{' '}
                <ComponentLink name="Card" /> без статуса убрана белая полоса.
              </li>
              <li>
                Подпись <ComponentLink name="ProgressBar" /> занимает отдельную строку. Индикатор получил роль
                progressbar и доступное имя.
              </li>
              <li>
                В обычной палитре улучшен контраст инициалов <ComponentLink name="Avatar" />, счётчиков{' '}
                <ComponentLink name="Button" />, текста{' '}
                <ComponentLink name="IconUnit" page="components-icon-stories--icon-unit-component" />, заголовка{' '}
                <ComponentLink name="SlideToggle" /> и предупреждений в{' '}
                <ComponentLink name="Table" page="table-stories--docs" />. В примерах Table и{' '}
                <ComponentLink name="Theme" page="introduction-theme--docs" /> текст учитывает тему. В примере
                SlideToggle озвучивается состояние избранного, в <ComponentLink name="Splitter" /> декоративная иконка
                убрана из порядка фокуса.
              </li>
              <li>
                Улучшена читаемость подписей <ComponentLink name="Input" /> и <ComponentLink name="PseudoInput" />,
                текста <ComponentLink name="Accordion" />, кнопок ghost secondary,{' '}
                <ComponentLink name="ToggleButtonGroup" /> и выбранного сегмента{' '}
                <ComponentLink name="SegmentButtonGroup" />. В историях <ComponentLink name="Radio" /> заголовки групп
                учитывают тему.
              </li>
              <li>
                У Avatar инициалы и силуэт используют один цвет. Счётчики Button и ToggleButtonGroup видны на фоне
                кнопки при выборе и наведении. В Alert с ошибкой цвет иконки совпадает с текстом. В обеих палитрах у
                зелёного Snackbar тёмные надписи.
              </li>
              <li>
                Повышен контраст текста в <ComponentLink name="Alert" />, <ComponentLink name="Link" />,{' '}
                <ComponentLink name="Badge" />, <ComponentLink name="Status" />, <ComponentLink name="Snackbar" /> и
                основных кнопках <ComponentLink name="Button" />. При наведении подчёркивание ссылки исчезает, а после
                ухода указателя возвращается.
              </li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.35.1 - <span className={styles.date}>17.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title={<ComponentLink name="Avatar" />}>
              <li>
                В акцентной палитре исправлена переменная для оверлея компонента при наведении — оверлей снова
                полупрозрачный, поэтому фото аватара остаётся видимым.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Breadcrumbs" />}>
              <li>В выпадающем списке скрытых пунктов ссылка теперь занимает всю строку.</li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.35.0 - <span className={styles.date}>17.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title={<ComponentLink name="Colors" page="introduction-colors--docs" />}>
              <li>Добавлена акцентная палитра для светлой и тёмной тем.</li>
              <li>
                Чтобы включить палитру, добавьте класс <code>.accent-palette</code> на корень приложения или нужный
                контейнер.
              </li>
              <li>
                В акцентной палитре улучшены контраст и состояния наведения и нажатия у Button, Alert, Badge, Checkbox,
                Status, Snackbar, Table, Pagination, Avatar, Stepper, Input, PseudoInput, Filter, FilterTip, OptionItem,
                ToggleButtonGroup, Sidebar и TreeList.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Theme" page="introduction-theme--docs" />}>
              <li>
                При включении тёмной темы useThemeSwitcher теперь ставит на html атрибут{' '}
                <code>data-ds-theme=&quot;dark&quot;</code> вместо <code>data-theme</code>, чтобы не конфликтовать с
                другими темами на <code>data-theme</code>.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  <ComponentLink name="ErrorPage" />, <ComponentLink name="Pagination" /> и{' '}
                  <ComponentLink name="ToggleButtonGroup" />
                </>
              }
            >
              <li>
                В ErrorPage контуры иллюстраций 403, 404 и стандартной ошибки переведены на CSS-переменные и теперь
                хорошо читаются в тёмной теме.
              </li>
              <li>
                В Pagination многоточие «…» больше не подсвечивается при наведении и не выглядит как кнопка. Выбранная
                страница сохраняет свой цвет при наведении.
              </li>
              <li>В ToggleButtonGroup выровнены по вертикали кнопки с подсказкой Tooltip.</li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.34.0 - <span className={styles.date}>14.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title={<ComponentLink name="Density" page="introduction-density--docs" />}>
              <li>
                Добавлена настройка плотности через <code>DensityProvider</code>, <code>useDensity</code> и атрибут{' '}
                <code>data-density</code> со значениями <code>default</code>, <code>touch</code> и <code>auto</code>.
              </li>
              <li>
                Размеры Button, контролов форм, селектов, пикеров, навигации и строк Table переведены на токены{' '}
                <code>--ds-*</code>, отступы Button — на <code>--ds-button-padding-*</code>.
              </li>
              <li>
                По умолчанию ничего не меняется. При включённой плотности отключается прежнее увеличение контролов на
                сенсорных экранах.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  <ComponentLink name="DatePicker" />, <ComponentLink name="TimePicker" />,{' '}
                  <ComponentLink name="SimpleSelect" />, <ComponentLink name="MultiSelect" /> и{' '}
                  <ComponentLink name="Modal" />
                </>
              }
            >
              <li>
                На экранах уже 600 пикселей селекты, пикеры и Modal открываются нижней шторкой с закрытием свайпом вниз.
                Прежний вид возвращается через <code>presentation=&quot;popover&quot;</code> или{' '}
                <code>mobileVariant=&quot;center&quot;</code>.
              </li>
              <li>В DatePicker с выбором времени шторка разделена на вкладки «Календарь» и «Время».</li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  <ComponentLink name="Card" />, <ComponentLink name="Header" /> и <ComponentLink name="Pagination" />
                </>
              }
            >
              <li>
                Card, Header и Pagination подстраиваются под ширину родителя через <code>@container</code>, если задать
                ему <code>container-type: inline-size</code>. Прежние правила <code>@media</code> сохранены.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  <ComponentLink name="SimpleSelect" />, <ComponentLink name="MultiSelect" />,{' '}
                  <ComponentLink name="Input" />, <ComponentLink name="Modal" />, <ComponentLink name="Tabs" /> и{' '}
                  <ComponentLink name="TimePicker" />
                </>
              }
            >
              <li>
                В SimpleSelect и MultiSelect добавлено свойство <code>loading</code> и усилена защита от изменения
                значения в состояниях <code>readOnly</code> и <code>loading</code>.
              </li>
              <li>
                Кнопка сброса Input теперь выводится элементом <code>button</code> с <code>aria-label</code> и доступна
                с клавиатуры. В тестах с <code>getByRole(&apos;button&apos;)</code> может понадобиться уточнить имя
                кнопки.
              </li>
              <li>
                В Modal добавлено свойство <code>initialFocusRef</code>, в Tabs свойство <code>label</code> у Tab теперь
                принимает <code>ReactNode</code>.
              </li>
              <li>В TimePicker открытая панель закрывается по Escape с откатом несохранённого значения.</li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.33.4 - <span className={styles.date}>02.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title={<ComponentLink name="Icon" />}>
              <li>При сборке с разделением кода Icon загружает SVG по имени при первом отображении.</li>
              <li>Компоненты ДС импортируют встроенные иконки напрямую из SVG-модулей.</li>
              <li>
                В Button передавайте известную иконку через startIcon или endIcon. Для выбора из нескольких имён
                используйте createIconSet.
              </li>
              <li>
                Если весь каталог нужен в одном JS-файле, добавьте условие nlmk-single-file в esbuild. В контрольной
                сборке все 1 807 иконок вошли по одному разу. Размер JS после gzip снизился с 1 219 до 819 кБ.
              </li>
              <li>
                На проверенном производственном экране браузер при первом открытии загрузил 224 кБ JavaScript вместо 471
                кБ в версии 2.32.2. Экономия составила около 248 кБ, или 53%. Переходы в заказы и оборудование
                дополнительной загрузки JS не потребовали.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Header" />}>
              <li>Заголовок страницы выводится элементом h1 с оформлением Heading2.</li>
              <li>В DateTime добавлен отступ 8 пикселей между датой и временем, в том числе в шапке страницы.</li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="DatePicker" />}>
              <li>
                В тёмной теме при наведении фон выбранной даты светлеет. Это также касается начала и конца диапазона.
              </li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.33.3 - <span className={styles.date}>01.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title="Цвета компонентов">
              <li>
                Цвета в светлой и тёмной темах приведены к макетам Figma. У Radio, Checkbox и Switch обновлены цвета
                контура и отметки выбора. Отключённый Radio сохраняет цвет своего варианта с прозрачностью 50%.
              </li>
              <li>
                У кнопок ghost исправлены цвета бейджа и иконки при нажатии. В SegmentButtonGroup, списках выбора и
                DatePicker обновлены заливки выбранных элементов и состояний наведения.
              </li>
              <li>
                Обновлены цвета текста, иконок и фона у Alert, Badge, Status и Snackbar. У ProgressBar цвет подписи
                процента теперь отличается от цвета заполненной полосы.
              </li>
              <li>
                Ячейки Table со статусами ошибки, предупреждения и успеха используют заливки соответствующего статуса в
                обычном и выбранном состояниях.
              </li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.33.2 - <span className={styles.date}>01.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem title={<ComponentLink name="Checkbox" />}>
              <li>
                У отмеченного и частично выбранного флажка теперь сплошная заливка. Белая галочка и знак минуса
                отображаются без обводки. При включённой повышенной контрастности у флажка и знака появляется контур.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Table" page="table-stories--docs" />}>
              <li>Исправлено предупреждение Sass при сборке стилей кнопки раскрытия группы столбцов.</li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.33.1 - <span className={styles.date}>01.12.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem
              title={
                <>
                  <ComponentLink name="MultiSelect" /> и <ComponentLink name="SimpleSelect" />
                </>
              }
            >
              <li>
                Выбранный пункт отмечен контрастной полосой у края строки. Полоса видна при наведении и при перемещении
                по списку с клавиатуры в обеих темах.
              </li>
              <li>
                В MultiSelect флажок «Выбрать все» показывает минус, когда выбрана часть пунктов, и галочку, когда
                выбраны все.
              </li>
              <li>
                У стрелки есть доступное имя «Открыть список» или «Закрыть список». Tab переводит фокус на поле и
                пропускает стрелку.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Modal" />}>
              <li>
                При открытии фокус переходит на первый доступный элемент. Кнопка закрытия называется «Закрыть окно».
              </li>
              <li>
                После закрытия фокус возвращается на кнопку открытия, даже если у поля задан <code>autoFocus</code>.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Button" />}>
              <li>При переходе по Tab вокруг кнопки появляется контрастная обводка в обеих темах.</li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Checkbox" />}>
              <li>Галочка и знак частичного выбора отображаются белым во всех цветовых вариантах.</li>
              <li>
                Свойство <code>indeterminate</code> включает нативное состояние частичного выбора.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Icon" />}>
              <li>
                Для иконки с известным именем используйте именованный импорт, например{' '}
                <code>{"import { IconSearchOutlined24 } from '@nlmk/ds-2.0'"}</code>. Сборщик с tree shaking исключит
                неиспользуемые иконки. Компонент <code>{'<Icon name={name} />'}</code> подключает полный реестр для
                выбора иконки во время выполнения.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Alert" />}>
              <li>
                При <code>{'severity="error"'}</code> заголовок и текст используют нейтральный цвет. Контраст на красной
                подложке составляет 13,48:1 в светлой теме и 7,54:1 в тёмной.
              </li>
            </ReleaseItem>
            <ReleaseItem title="Контраст компонентов в светлой и тёмной темах">
              <li>Скорректирован фон инициалов в Avatar и добавлена обводка текущей страницы в Pagination.</li>
              <li>Повышен контраст подписей полей, ссылок, уведомлений и иконок в Status.</li>
            </ReleaseItem>
            <ReleaseItem title={<ComponentLink name="Table" page="table-stories--docs" />}>
              <li>
                В настройках таблицы группы столбцов можно раскрывать и сворачивать с клавиатуры. Скринридеру доступно
                состояние каждой группы.
              </li>
              <li>
                В настройках столбцов значки перетаскивания, видимости и закрепления используют нейтральный серый цвет.
              </li>
              <li>Изменён фон ячеек ошибки, предупреждения и успеха для повышения контраста текста.</li>
              <li>В заголовке столбца с активным фильтром отображается один нижний разделитель.</li>
            </ReleaseItem>
          </ul>
          <Typography variant="Subheading3-Medium">
            v2.33.0 - <span className={styles.date}>27.11.26</span>
          </Typography>
          <ul className={styles.list}>
            <ReleaseItem
              title={
                <>
                  Обновлены <ComponentLink name="Input" />, <ComponentLink name="Radio" /> и{' '}
                  <ComponentLink name="Switch" />.
                </>
              }
            >
              <li>Input связывает подсказку с полем и поддерживает нативную проверку обязательного значения.</li>
              <li>
                Radio с общим свойством <code>name</code> образуют группу. Switch переключается с клавиатуры.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлены <ComponentLink name="Tabs" /> и <ComponentLink name="DragAndDrop" />.
                </>
              }
            >
              <li>Вкладки поддерживают стрелки, Home и End.</li>
              <li>
                При выборе и перетаскивании файлов проверяются формат и количество. Во время загрузки доступна отмена.
              </li>
            </ReleaseItem>
            <ReleaseItem title={<>Исправлен компонент DateTime.</>}>
              <li>Время обновляется в начале следующей минуты.</li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Исправлен компонент <ComponentLink name="Modal" />.
                </>
              }
            >
              <li>Кнопка закрытия остаётся в пределах экрана при перетаскивании и на узких экранах.</li>
              <li>Во вложенных Modal и Drawer клавиша Escape закрывает верхнее окно и возвращает фокус.</li>
              <li>Длинное содержимое прокручивается внутри окна.</li>
              <li>
                Диалогам Modal и Drawer можно задать доступное имя через <code>aria-label</code> или{' '}
                <code>aria-labelledby</code>.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлён компонент <ComponentLink name="Checkbox" />.
                </>
              }
            >
              <li>Повышен контраст границы флажка.</li>
              <li>На сенсорном экране галочка и знак частичного выбора остаются по центру флажка.</li>
              <li>
                Атрибуты <code>aria-label</code>, <code>aria-labelledby</code> и <code>aria-describedby</code>{' '}
                применяются к самому флажку. Скринридер озвучивает его имя и описание.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлены компоненты <ComponentLink name="Badge" /> и <ComponentLink name="Status" />.
                </>
              }
            >
              <li>Повышен контраст текста на цветном фоне.</li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлён компонент <ComponentLink name="Pagination" />.
                </>
              }
            >
              <li>
                Свойство <code>{'mode="rows"'}</code> выводит только выбор количества записей.
              </li>
              <li>
                Номер страницы можно выбрать клавишами Tab и Enter или пробелом. Текущая страница отмечена атрибутом{' '}
                <code>{'aria-current="page"'}</code>.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Исправлен компонент <ComponentLink name="Accordion" />.
                </>
              }
            >
              <li>
                Заголовок получает фокус и раскрывается по Enter или пробелу. Скринридеру доступно состояние раскрытия.
              </li>
              <li>
                Раскрытие и сворачивание секции занимают 300 мс. При системной настройке уменьшения движения
                переключение происходит сразу.
              </li>
              <li>Открытая секция сохраняется при перерисовке родителя.</li>
              <li>
                Стрелка поворачивается в такт панели. Повторное нажатие меняет направление анимации с текущей высоты.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Исправлен компонент <ComponentLink name="Avatar" />.
                </>
              }
            >
              <li>
                Повышен контраст инициалов в светлой теме. В узком flex-контейнере аватар сохраняет круглую форму.
              </li>
              <li>
                После ошибки загрузки фотографии аватар показывает инициалы или силуэт и принимает новый адрес
                изображения.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Исправлен компонент{' '}
                  <ComponentLink name="SegmentButton" page="components-segmentbuttongroup-info--docs" />.
                </>
              }
            >
              <li>Повышен контраст текста в тёмной теме в обычном состоянии, при наведении и при выборе сегмента.</li>
              <li>Выровнены высоты сегментов M и S. Одиночный сегмент получает рамку со всех сторон.</li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Исправлен компонент <ComponentLink name="Table" page="table-stories--docs" />.
                </>
              }
            >
              <li>Числовые заголовки сохраняют место под стрелку сортировки. Активный фильтр отмечен линией 2px.</li>
              <li>Обновлены цвета предупреждений и отключённых ячеек в обеих темах.</li>
              <li>Для Filter доступны высоты 32px, 40px и 56px и выравнивание по правому краю.</li>
              <li>
                Горизонтальные разделители между строками имеют толщину 1px. При смене темы цвета ячеек и заголовков
                обновляются сразу.
              </li>
              <li>
                Повышен контраст выбранных ячеек. Указатель появляется над заголовками и ячейками с обработчиком
                нажатия.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлены компоненты <ComponentLink name="SimpleSelect" />, <ComponentLink name="MultiSelect" />,{' '}
                  <ComponentLink name="ComboBox" /> и <ComponentLink name="Tabs" />.
                </>
              }
            >
              <li>
                Над полем поиска курсор принимает форму текстовой каретки. Над полем выбора и вкладками появляется
                указатель.
              </li>
              <li>
                Длинные названия в списке MultiSelect переносятся внутри своего пункта. При наведении соседние строки
                остаются читаемыми.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Исправлен компонент <ComponentLink name="Header" />.
                </>
              }
            >
              <li>При нехватке ширины навигация и действия переносятся на следующую строку.</li>
              <li>
                На узких экранах Breadcrumbs и заголовок SlideToggle допускают перенос, а иллюстрация ErrorPage
                помещается по ширине контейнера.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Исправлены компоненты Scrollbar и <ComponentLink name="Spinner" />.
                </>
              }
            >
              <li>Scrollbar учитывает настройки прокрутки по каждой оси.</li>
              <li>Spinner показывает индикатор загрузки при передаче дочернего элемента произвольного типа.</li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Добавлен компактный индикатор для <ComponentLink name="Spinner" /> и <ComponentLink name="Button" />.
                </>
              }
            >
              <li>
                Размер <code>{'size="s"'}</code> выводит спиннер диаметром 16px.
              </li>
              <li>
                Свойство <code>loading</code> показывает индикатор внутри кнопки и блокирует повторное нажатие.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлён <ComponentLink name="Splitter" />.
                </>
              }
            >
              <li>
                Разделитель учитывает ширину или высоту ручки при расчёте размеров панелей. Поддерживается
                перетаскивание мышью и касанием.
              </li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлён <ComponentLink name="Grid" />.
                </>
              }
            >
              <li>Grid учитывает промежутки между колонками при расчёте ширины.</li>
            </ReleaseItem>
            <ReleaseItem
              title={
                <>
                  Обновлён <ComponentLink name="ToggleButtonGroup" />.
                </>
              }
            >
              <li>
                Активную кнопку можно задавать через <code>active</code>. Кнопки поддерживают Enter и пробел, сообщают
                состояние выбора скринридеру и учитывают <code>disabled</code> группы.
              </li>
            </ReleaseItem>
            <ReleaseItem title="Обновлён компонент ThemeSwitcher.">
              <li>
                По умолчанию выбор темы хранится до конца сессии. Свойство <code>{'storage="local"'}</code> сохраняет
                выбор между сессиями и добавляет кнопку «Вернуть системную тему».
              </li>
            </ReleaseItem>
            <ReleaseItem title="Обновлён пакет дизайн-системы.">
              <li>
                Доступен прямой импорт JavaScript-модулей <code>@nlmk/ds-2.0/Table</code> и{' '}
                <code>@nlmk/ds-2.0/TreeList</code>.
              </li>
              <li>
                Добавлены три начертания PT Root UI в формате WOFF2. Для локальной загрузки подключите{' '}
                <code>@nlmk/ds-2.0/css/pt-root-ui.css</code>.
              </li>
              <li>
                Путь <code>@nlmk/ds-2.0/css/style.css</code> указывает на основной файл стилей пакета.
              </li>
              <li>
                Типы JSX в объявлениях компонентов используют пространство имён <code>React.JSX</code>.
              </li>
            </ReleaseItem>
            <ReleaseItem title="Удалены устаревшие компоненты Chip и Select.">
              <li>
                Для меток используйте <ComponentLink name="Badge" /> или <ComponentLink name="Status" />. Для выбора
                одного значения используйте <ComponentLink name="SimpleSelect" />, нескольких —{' '}
                <ComponentLink name="MultiSelect" />.
              </li>
            </ReleaseItem>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.32.3 - <span className={styles.date}>25.11.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена клавиатурная навигация, включаемая свойством keyboardNavigation (по умолчанию false)
              </li>
              <li className={styles['left-padding']}>
                - Добавлено управление пунктами и вложенными разделами с помощью стрелок и Enter в вертикальном,
                горизонтальном и адаптивном меню
              </li>
              <li className={styles['left-padding']}>
                - Добавлено закрытие меню по Escape с возвратом фокуса на кнопку открытия, в том числе при
                manualExpansion
              </li>
              <li className={styles['left-padding']}>
                - Добавлены видимый индикатор фокуса и управление фильтром «Избранное» с клавиатуры
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.32.2 - <span className={styles.date}>20.10.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .<li className={styles['left-padding']}>- Исправлено искажение года при ручном вводе периода</li>
              <li className={styles['left-padding']}>- Исправлен ввод периода в режимах выбора месяца и года</li>
              <li className={styles['left-padding']}>- Исправлен ввод периода со сменами</li>
              <li className={styles['left-padding']}>
                - Исправлены вставка периода и ввод поверх выделенного или заполненного значения
              </li>
              <li className={styles['left-padding']}>
                - При уходе из поля без изменений onChange и onPeriodChange больше не вызываются
              </li>
              <li className={styles['left-padding']}>- Поле с readOnly больше не меняется при вводе и вставке</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.32.1 - <span className={styles.date}>24.08.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Пользовательский блок закреплен под шапкой: при прокрутке длинного меню аватар больше не обрезается
              </li>
              <li className={styles['left-padding']}>
                - Аватар по умолчанию отображается, если Sidebar.Avatar не передан
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.32.0 - <span className={styles.date}>18.08.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена функциональность ручного открытия и закрытия бокового меню, свойство - manualExpansion
              </li>
              <li className={styles['left-padding']}>
                - Добавлен адаптивный режим: на ширине экрана меньше 768px меню сворачивается в бургер и открывается
                выезжающей панелью
              </li>
              <li className={styles['left-padding']}>
                - В адаптивном режиме горизонтальная ориентация отображается как вертикальная панель
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                Cell
              </Link>
              .<li className={styles['left-padding']}>- Добавлен data-атрибут data-ui-cell-content</li>
              <li className={styles['left-padding']}>
                - Удален лишний элемент div, оборачивавший кастомный контент ячейки
              </li>
            </li>
            <li>
              • Добавлена адаптивность под сенсорные экраны.
              <li className={styles['left-padding']}>
                - На устройствах с сенсорным вводом интерактивные элементы получили минимальную область нажатия 44px
              </li>
              <li className={styles['left-padding']}>
                - Затронуты компоненты: Accordion, Alert, ArrowButton, AttachFiles, Button, Card, Checkbox, DragAndDrop,
                FilterTip, Input, ListItem, NotificationCard, NotificationGroup, NotificationItem, PseudoInput, Radio,
                SegmentButtonGroup, SlideToggle, Snackbar, Switch
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.31.6 - <span className={styles.date}>18.06.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые иконки: IconGuideOutlined, IconPauseCircleOutlined
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.31.5 - <span className={styles.date}>11.06.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-tooltip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство stretch — растягивает область наведения на весь контейнер
              </li>
              <li className={styles['left-padding']}>- Добавлено свойство style — инлайн-стили области наведения</li>
            </li>
            <li>
              • Исправлен компонент Select .
              <li className={styles['left-padding']}>- Исправлено позиционирование списка в модальном окне</li>
              <li className={styles['left-padding']}>- Исправлено закрытие списка при скролле вне селекта</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.31.4 - <span className={styles.date}>15.05.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлена новая иконка: IconHealthCenter</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.31.3 - <span className={styles.date}>06.05.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-divider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Divider
              </Link>
              .<li className={styles['left-padding']}>- Убрана лишняя обёртка у вертикального Divider</li>
              <li className={styles['left-padding']}>- Добавлены ARIA-атрибуты для доступности</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.31.2 - <span className={styles.date}>30.04.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-divider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Divider
              </Link>
              .<li className={styles['left-padding']}>- Исправлены отступы у вертикального Divider</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-attachfiles-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                AttachFiles
              </Link>
              .
              <li className={styles['left-padding']}>
                - Тип пропа title изменён на ReactNode — теперь принимает любой JSX
              </li>
              <li className={styles['left-padding']}>- Обновлены стили компонента</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-draganddrop-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DragAndDrop
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые значения размеров M и S (старые l, m помечены deprecated)
              </li>
              <li className={styles['left-padding']}>- Обновлены стили компонента</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.31.1 - <span className={styles.date}>22.04.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-filter-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Filter
              </Link>
              .<li className={styles['left-padding']}>- Добавлен multiselect-режим</li>
              <li className={styles['left-padding']}>- Обновлены стили компонента</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .<li className={styles['left-padding']}>- Добавлен проп description у ComboBoxOption</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.31.0 - <span className={styles.date}>20.04.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены компоненты{' '}
              <Link
                href="./?path=/docs/components-notificationcard-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                NotificationCard
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-notificationgroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                NotificationGroup
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-notificationitem-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                NotificationItem
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.30.1 - <span className={styles.date}>17.04.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-tabs-info--docs" target="blank" className={styles['link-changelog']}>
                Tabs
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена вертикальная ориентация табов через проп orientation
              </li>
              <li className={styles['left-padding']}>
                - Добавлен проп tabPosition для размещения вертикальной панели табов (left / right)
              </li>
              <li className={styles['left-padding']}>
                - Добавлен проп maxTabWidth для ограничения ширины таба в вертикальном режиме с ellipsis и тултипом на
                overflow
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.30.0 - <span className={styles.date}>16.04.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлен проп startIcon для размещения иконки слева внутри инпута
              </li>
            </li>
            <li>
              • Добавлена{' '}
              <Link href="./?path=/docs/tokens-z-index-info--docs" target="blank" className={styles['link-changelog']}>
                система z-index токенов
              </Link>
              .
              <li className={styles['left-padding']}>
                - Введены CSS-переменные для управления z-index: --z-base, --z-raised, --z-dropdown, --z-sticky,
                --z-sidebar, --z-drawer, --z-modal, --z-modal-stacked, --z-portal, --z-tooltip
              </li>
              <li className={styles['left-padding']}>- Компоненты переведены на использование z-index токенов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.29.2 - <span className={styles.date}>06.04.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-imagepreview-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ImagePreview
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена возможность использовать модальное окно просмотра изображений ImagePreviewModal независимо
                от ImagePreview
              </li>
              <li className={styles['left-padding']}>
                - Добавлены новые параметры для настройки поведения ImagePreview (скрытие кнопки для загрузки в
                модальном окне, наличие зума в модальном окне, ccs класс для модального окна)
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.29.1 - <span className={styles.date}>23.03.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-comments-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Comments
              </Link>
              .
              <li className={styles['left-padding']}>- Исправлено отображение текста комментария с переносом строки</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.29.0 - <span className={styles.date}>12.03.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-comments-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Comments
              </Link>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.28.4 - <span className={styles.date}>13.03.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-imagepreview-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ImagePreview
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлено отображение тултипа внутри модального окна просмотра изображений
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.28.3 - <span className={styles.date}>11.03.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-splitter-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Splitter
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены параметры topComponentSize и bottomComponentSize для установки начального размера панелей
              </li>
              <li className={styles['left-padding']}>
                - Добавлен параметр isShowBottomComponent для возможности скрывать/показывать нижнюю панель
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
              <li className={styles['left-padding']}>
                - Кнопка сброса теперь корректно работает при поиске и выборе значения: очищает строку поиска при сбросе
                и (опционально) при выборе, а клики по иконке сброса не считаются кликом вне компонента
                (ClickAwayListener игнорирует reset)
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.28.2 - <span className={styles.date}>04.03.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые иконки: IconFileEML, IconFileHTML, IconFileImage, IconFileVideo
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.28.1 - <span className={styles.date}>03.03.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-checkbox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Checkbox
              </Link>
              .<li className={styles['left-padding']}>- Оптимизирован рендеринг иконок состояния</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-divider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Divider
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена обертка vertical-wrapper для корректной поддержки высоты вертикальных разделителей
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .<li className={styles['left-padding']}>- Исправлено наложение длинного текста label на иконку</li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-inputslider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                InputSlider
              </Link>
              .<li className={styles['left-padding']}>- Исправлено позиционирование правого значения слайдера</li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-skeletonloader-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SkeletonLoader
              </Link>
              .
              <li className={styles['left-padding']}>
                - Между элементами скелетона в горизонтальном ряду добавлен отступ
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-videowindow-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                VideoWindow
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена работа перетаскивания (draggable): окно корректно следует за курсором при использовании
                draggableStartPosition
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.28.0 - <span className={styles.date}>02.03.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-imagepreview-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ImagePreview
              </Link>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.27.4 - <span className={styles.date}>10.02.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент DateTime.
              <li className={styles['left-padding']}>
                - Добавлена поддержка локализации через prop locale (&apos;ru&apos; | &apos;en&apos;)
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .<li className={styles['left-padding']}>- Исправлена локализация label в PseudoInput режиме</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена поддержка локализации через prop locale (&apos;ru&apos; | &apos;en&apos;).
              </li>
              <li className={styles['left-padding']}>
                - Кнопка сворачивания/разворачивания теперь локализована: &quot;Свернуть&quot;/&quot;Развернуть&quot;
                для русского и &quot;Collapse&quot;/&quot;Expand&quot; для английского
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-videowindow-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                VideoWindow
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена поддержка локализации через prop locale (&apos;ru&apos; | &apos;en&apos;)
              </li>
              <li className={styles['left-padding']}>
                - Локализованы кнопки управления окном: &quot;Перейти в полноэкранный режим&quot;/&quot;Enter fullscreen
                mode&quot;, &quot;Выйти из полноэкранного режима&quot;/&quot;Exit fullscreen mode&quot;,
                &quot;Развернуть&quot;/&quot;Expand&quot;, &quot;Свернуть&quot;/&quot;Collapse&quot;,
                &quot;Закрыть&quot;/&quot;Close&quot;
              </li>
            </li>
            <li>
              • Обновлен компонент ColumnSetting.
              <li className={styles['left-padding']}>
                - Добавлена поддержка локализации через prop locale (&apos;ru&apos; | &apos;en&apos;)
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена поддержка локализации через prop locale (&apos;ru&apos; | &apos;en&apos;)
              </li>
              <li className={styles['left-padding']}>
                - Локализован placeholder поиска: &quot;Поиск&quot;/&quot;Search&quot;
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.27.3 - <span className={styles.date}>19.01.26</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Удалена зависимость lodash. Все функции lodash заменены на нативные JavaScript методы.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.27.2 - <span className={styles.date}>29.12.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Миграция на React 19 и обновление сборки.
              <li className={styles['left-padding']}>
                - Обновлена версия React до 19 для улучшения производительности и новых возможностей
              </li>
              <li className={styles['left-padding']}>
                - Vite обновлен до версии 7 и улучшена конфигурация сборки библиотеки
              </li>
              <li className={styles['left-padding']}>
                - Внедрен режим Preserve Module для оптимизации tree-shaking и уменьшения размера бандла
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-tooltip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена критическая ошибка со свойством clickable, оно не работало корректно из-за CSS-стиля
                pointer-events: none
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                MenuItem
              </Link>
              .
              <li className={styles['left-padding']}>
                - Расширен тип для иконки элемента меню. Теперь можно передавать не только строку (название иконки), но
                и JSX-элемент.
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.26.4 - <span className={styles.date}>20.11.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые иконки: IconCombineFilled, IconCombineOutlined
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.26.3 - <span className={styles.date}>31.10.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-timepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TimePicker
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство portalContainerId для управления контейнером портала
              </li>
              <li className={styles['left-padding']}>
                - Исправлена логика отображения кнопки сброса: теперь показывается только при наличии значения для
                сброса
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-segmentbuttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SegmentButtonGroup
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство active для установки активной кнопки по умолчанию
              </li>
              <li className={styles['left-padding']}>- Добавлено свойство disabled для отключения отдельных кнопок</li>
              <li className={styles['left-padding']}>
                - Исправлена реактивность свойства active: теперь корректно реагирует на изменения извне
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.26.2 - <span className={styles.date}>22.10.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен хук{' '}
              <Link
                href="https://github.com/nlmk-group/ds-2.0/tree/dev/src/components/ThemeSwitcher"
                target="blank"
                className={styles['link-changelog']}
              >
                useThemeSwitcher
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено автоматическое восстановление темы из sessionStorage при инициализации
              </li>
              <li className={styles['left-padding']}>- Исправлено сохранение темы после перезагрузки страницы</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.26.1 - <span className={styles.date}>21.10.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлён компонент{' '}
              <Link
                href="./?path=/docs/components-slidetoggle-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SlideToggle
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство defaultOpen для установки состояния по умолчанию
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые иконки: PinLeftFilled, PinRightFilled, Antibaktery
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.26.0 - <span className={styles.date}>14.10.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-multielect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                MultiSelect
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.15 - <span className={styles.date}>01.10.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-divider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Divider
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена типизация свойств orientation и type с использованием enum
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство displayValue для кастомного отображения текста в инпуте
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-pagination-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Pagination
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство itemsLabel для кастомизации текста в селекте выбора количества записей
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-splitter-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Splitter
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство orientation для управления ориентацией разделителя (horizontal/vertical)
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.14 - <span className={styles.date}>15.09.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент Select .
              <li className={styles['left-padding']}>- Добавлено свойство reset для сброса выбранного значения</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.13 - <span className={styles.date}>26.08.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Datepicker
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена логика работы с датой при потере фокуса на поле ввода компонента
              </li>
            </li>
            <li>• Расширен экспорт типов из индекса пакета.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.12 - <span className={styles.date}>20.08.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент Select .
              <li className={styles['left-padding']}>
                - Добавлена поддержка HTML атрибута required для валидации форм
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-drawer-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Drawer
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена проблема с закрытием панели при клике на интерактивные элементы внутри drawer
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.11 - <span className={styles.date}>20.08.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена поддержка свойства disabled для элементов списка в компонентах ComboList и
                ComboDraggableList
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.10 - <span className={styles.date}>18.07.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены свойства sameLevelDragOnly и onDrop для элементов дерева
              </li>
              <li className={styles['left-padding']}>
                - Добавлены свойства disabled, disableDraggable, icon для дерева
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.9 - <span className={styles.date}>30.07.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена возможность подсчета только листовых элементов в ComboTreeList (countOnlyLevel={-1})
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.8 - <span className={styles.date}>16.07.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Улучшен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Combobox
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлен пропс autoFocusSearch для автоматического фокуса на поле поиска при открытии выпадающего
                списка (по умолчанию false)
              </li>
              <li className={styles['left-padding']}>
                - Добавлен пропс autoExpandOnSearch для автоматического раскрытия дерева элементов при поиске (по
                умолчанию false)
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-breadcrumbs-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Breadcrumbs
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена проблема с некликабельными ссылками в выпадающем списке хлебных крошек
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.7 - <span className={styles.date}>09.07.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые иконки: FileDOCX, FilePDF, FileXLS, FileNoType, FileZIP, FilePPT,
                PerformanceManagement, DataGovernance
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.6 - <span className={styles.date}>02.07.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено полное наследование всех пропсов от компонента Input для максимальной совместимости
              </li>
              <li className={styles['left-padding']}>
                - Добавлен пропс inputStyle для стилизации внутреннего Input компонента
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-illustration-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Illustration
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены fallback hex значения в SVG иллюстрации для корректного отображения при отсутствии CSS
                переменных
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-inputslider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                InputSlider
              </Link>
              .
              <li className={styles['left-padding']}>- Добавлен пропс valueSuffix для контроля отображения суффикса</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.5 - <span className={styles.date}>24.06.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Datepicker
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена проблема совместимости пропсов withPortal и isOpenOnFocus: календарь больше не закрывается
                до выбора значения при клике по дате
              </li>
              <li className={styles['left-padding']}>
                - Добавлена корректная обработка excludeRef для ClickAwayListener при использовании портала
              </li>
            </li>
            <li>
              • Расширен компонент{' '}
              <Link
                href="./?path=/docs/components-grid-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Grid
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена поддержка адаптивных размеров через свойство size с breakpoint&apos;ами (xs, sm, md, lg, xl)
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлен визуальный баг с эффектом разрыва границы инпута для лейбла при изменении масштаба страницы
              </li>
              <li className={styles['left-padding']}>
                - Добавлена поддержка старых браузеров Chrome версии 115 и ниже: :placeholder-shown заменен на value при
                условии отображения лейбла. Для корректного отображения value и label при первом рендере
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.4 - <span className={styles.date}>16.06.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link href="./?path=/docs/components-box-info--docs" target="blank" className={styles['link-changelog']}>
                Box
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена система приоритетов для spacing свойств в соответствии со стандартом MUI
              </li>
              <li className={styles['left-padding']}>
                - Изменена логика padding: теперь используются отдельные CSS-свойства (paddingTop, paddingRight, etc.)
                вместо строки padding
              </li>
              <li className={styles['left-padding']}>
                - Исправлена функция getPadding для корректной обработки undefined значений
              </li>
              <li className={styles['left-padding']}>- Добавлена полная декларация типов Box.d.ts</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.3 - <span className={styles.date}>10.06.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена декларация типов для{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                Table
              </Link>{' '}
              и дочерних компонентов.
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.2 - <span className={styles.date}>09.06.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлена типизация свойства color у компонентов Select и{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.1 - <span className={styles.date}>06.06.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-drawer-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Drawer
              </Link>
              .<li className={styles['left-padding']}>- Исправлена работа закрытия панели при нажатии на Escape</li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-dropdown-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Dropdown
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлено наследование свойств от компонента{' '}
                <Link
                  href="./?path=/docs/components-button-info--docs"
                  target="blank"
                  className={styles['link-changelog']}
                >
                  Button
                </Link>
                .
              </li>
              <li className={styles['left-padding']}>
                - Исправлена работа argtypes в компоненте Dropdown с учетом новых props
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.25.0 - <span className={styles.date}>27.05.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Миграция сборки библиотеки со Snowpack на Vite.
              <li className={styles['left-padding']}>
                - Переведена система сборки со Snowpack на Vite для улучшения производительности
              </li>
            </li>
            <li>
              • Изменены компоненты{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-autocomplete-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Autocomplete
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Datepicker
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-timepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Timepicker
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Combobox
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-dropdown-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Dropdown
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-legend-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Legend
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлен отступ между выпадающим списком и источником выпадающего списка
              </li>
              <li className={styles['left-padding']}>
                - Теперь выпадающий список в компонентах выше скрывает helperText
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-modal-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Modal
              </Link>
              .<li className={styles['left-padding']}>- Актуализирован цвет заднего фона</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Актуаилизирована иконка CloseOutlined в соответствии макету</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .<li className={styles['left-padding']}>- Удалено свойство onSearch</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.24.1 - <span className={styles.date}>20.05.25</span>
          </Typography>
          <Badge variant="outline" color="error">
            Broken - Do Not Use
          </Badge>
          <ul className={styles.list}>
            <li>
              • Исправлены проблемы сборки библиотеки.
              <li className={styles['left-padding']}>
                - Добавлены зависимости clsx, date-fns, flat, lodash и другие в список внешних модулей Snowpack
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.24.0 - <span className={styles.date}>15.05.25</span>
          </Typography>
          <Badge variant="outline" color="error">
            Broken - Do Not Use
          </Badge>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-stepper-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Stepper
              </Link>
              .<li className={styles['left-padding']}>- Добавлено свойство color в компонентах Step и Stepper</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-skeletonloader-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SkeletonLoader
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство animation для выбора типа анимации компонента
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.23.1 - <span className={styles.date}>15.05.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство checkableSimple для независимого выбора чекбоксов в ComboTreeList
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлен визуальный баг взаимодействия свойств placeholder и label при наличии атрибута multiple
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.23.0 - <span className={styles.date}>14.05.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .<li className={styles['left-padding']}>- Удалено значение maxLevel по умолчанию у ComboTreeList</li>
              <li className={styles['left-padding']}>
                - Доработана логика рендеринга последнего элемента у ComboTreeList
              </li>
              <li className={styles['left-padding']}>
                - Добавлено выравнивание для вложенных элементов TreeList, не имеющих дочерние элементы
              </li>
              <li className={styles['left-padding']}>
                - Добавлено внутреннее свойство treeOptions для чекбокса CheckAll, благодаря которому в ComboBoxTree
                чекбоксы выбираются правильно
              </li>
              <li className={styles['left-padding']}>- Исправлена логика работы свойства initialValue</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/story/components-icon-stories--icon-unit-component"
                target="blank"
                className={styles['link-changelog']}
              >
                IconUnit
              </Link>
              .
              <li className={styles['left-padding']}>
                - Параметр unit стал обязательным для корректного отображения компонента
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
              <li className={styles['left-padding']}>
                - Улучшена работа с react-popper при withPortal=false: настроено корректное позиционирование выпадающего
                списка с fallbackPlacement и rootBoundary для автоматической адаптации при ограниченном пространстве
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.8 - <span className={styles.date}>30.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена работа свойств helperText и pseudo для компонента SimpleSelect
              </li>
              <li className={styles['left-padding']}>- Изменена иконка reset в компонентах Input на 16px</li>
            </li>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/story/components-icon-stories--icon-unit-component"
                target="blank"
                className={styles['link-changelog']}
              >
                IconUnit
              </Link>{' '}
              для отображения единиц измерения в текстовом формате.
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.7 - <span className={styles.date}>23.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Улучшена кросс-платформенная совместимость.
              <li className={styles['left-padding']}>- Добавлена поддержка Windows при работе с библиотекой</li>
              <li className={styles['left-padding']}>
                - Исправлены пути с двоеточиями, которые вызывали ошибки при использовании в Windows
              </li>
              <li className={styles['left-padding']}>
                - Библиотеки react-dnd, react-dnd-html5-backend и rc-tree перемещены в optionalDependencies
              </li>
              <li className={styles['left-padding']}>
                - Добавлен Snowpack плагин для автоматического переименования файлов с двоеточиями
              </li>
              <li className={styles['left-padding']}>- Отключены полифиллы Node.js для уменьшения размера сборки</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые иконки Grafana, RezMetallaOutlined, PennantOutlined и PennantFilled
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.6 - <span className={styles.date}>21.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-dropdown-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Dropdown
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена работа атрибутов data-ui-dropdown-menu и data-ui-dropdown-menu-portal в компоненте
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.5 - <span className={styles.date}>18.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                ColumnSetting
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.4 - <span className={styles.date}>16.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .<li className={styles['left-padding']}>- Добавлены свойства onDragStart и onDragEnd</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                Top
              </Link>
              .<li className={styles['left-padding']}>- Изменен тип свойства title. Теперь принимает ReactNode</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-drawer-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Drawer
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство clickAwayEventType для указания типа события для закрытия панели при клике вне её
                области
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.3 - <span className={styles.date}>14.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлены стили элементов дерева в состояниях hover и selected
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.2 - <span className={styles.date}>11.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлена новая иконка MES (ClaimScan)</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено визуальное отображение обязательного поля при наличии атрибута required
              </li>
              <li className={styles['left-padding']}>- Изменены отступы в компоненте</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.1 - <span className={styles.date}>03.04.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент Select .
              <li className={styles['left-padding']}>- Добавлена поддержка асинхронной загрузки опций через onOpen</li>
              <li className={styles['left-padding']}>- Добавлена поддержка асинхронного поиска через onSearch</li>
              <li className={styles['left-padding']}>
                - Добавлен индикатор загрузки (isLoading) при асинхронных операциях
              </li>
              <li className={styles['left-padding']}>
                - Оптимизирована производительность при работе с большими списками
              </li>
            </li>
          </ul>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/components-tabs-info--docs" target="blank" className={styles['link-changelog']}>
                Tabs
              </Link>
              .<li className={styles['left-padding']}>- Высота компонента Tab уменьшена с 44px до 38px</li>
            </li>
          </ul>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                Table
              </Link>
              .<li className={styles['left-padding']}>- Установлен цвет текста по умолчанию для компонента</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.22.0 - <span className={styles.date}>27.03.25</span>
          </Typography>
          <Badge variant="outline" color="warning">
            Breaking Changes
          </Badge>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-datetime-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DateTime
              </Link>
              .<li className={styles['left-padding']}>- Актуализированы стили согласно макету и типография</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-header-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Header
              </Link>
              .<li className={styles['left-padding']}>- Удалены свойства type и bg</li>
              <li className={styles['left-padding']}>- Актуализированы стили согласно макету</li>
              <li className={styles['left-padding']}>
                - Изменена логика использования и переименованы свойства для кнопок-обработчиков
              </li>
              <li className={styles['left-padding']}>- Добавлены кнопки message, print и video</li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые пропсы: logo для возможности добавить пользовательский логотип или другую ReactNode,
                isShowUserControl для управления отображением блока пользователя, className и style для расширенной
                стилизации
              </li>
              <li className={styles['left-padding']}>
                - Улучшена поддержка data-ui атрибутов для всех внутренних компонентов для более гибкой кастомизации
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.21.2 - <span className={styles.date}>26.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлен баг со сборкой файлов в библиотеке.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.21.1 - <span className={styles.date}>26.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Улучшена логика отображения чекбоксов с поддержкой режимов checkable и checkableSimple
              </li>
              <li className={styles['left-padding']}>
                - Добавлено корректное отображение состояния multiple (indeterminate) у родительских чекбоксов
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.21.0 - <span className={styles.date}>26.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-videowindow-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                VideoWindow
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.20.5 - <span className={styles.date}>25.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлено отображение состояния чекбокса родительского узла при частичном выборе дочерних элементов
                (добавлен multiple с checked состоянием)
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.20.4 - <span className={styles.date}>24.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Задан тип компонента{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              , в остальных компонентах Дизайн системы.
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлено значение z-index для компонентов Sidebar, Submenu и SubmenuItem
              </li>
              <li className={styles['left-padding']}>- Добавлен title в SubmenuItem для label</li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
              <li className={styles['left-padding']}>
                - Изменено значение z-index для компонента при использовании withPortal
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.20.3 - <span className={styles.date}>21.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-segmentbuttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SegmentButtonGroup
              </Link>
              .<li className={styles['left-padding']}>- Добавлен экспорт SegmentButton</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.20.2 - <span className={styles.date}>17.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-autocomplete-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Autocomplete
              </Link>
              .<li className={styles['left-padding']}>- Исправлена логика работы свойства onLoadOptions</li>
              <li className={styles['left-padding']}>
                - Выпадающий список теперь не закрывается после выбора через onClick
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .<li className={styles['left-padding']}>- Добавлено свойство style для iconButton</li>
            </li>
            <li>
              • Улучшен компонент{' '}
              <Link
                href="./?path=/docs/components-pagination-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Pagination
              </Link>
              .
              <li className={styles['left-padding']}>
                - Свойство setCurrentPage стало опциональным. Теперь компонент поддерживает два подхода к управлению
                состоянием: через прямое обновление состояния (setCurrentPage) или через обработку событий
                (onPageChange).
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.20.1 - <span className={styles.date}>13.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлен useEffect для обновления внутреннего состояния при изменении входных данных
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.20.0 - <span className={styles.date}>12.03.25</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-segmentbuttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SegmentButtonGroup
              </Link>
              . Обновлены типы, добавлены новые пропсы и изменена структура компонента.
              <li className={styles['left-padding']}>- Изменены свойства компонента SegmentButton</li>
              <li className={styles['left-padding']}>- Добавлен контекст для передачи свойств</li>
              <li className={styles['left-padding']}>
                - Изменена реализация использования компонента SegmentButtonGroup
              </li>
              <li className={styles['left-padding']}>- Актуализированы тесты</li>
              <li className={styles['left-padding']}>- Удалено свойство color</li>
              <li className={styles['left-padding']}>- Актуализированы стили согласно макету</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые иконки MES, Metallurgy и System</li>
              <li className={styles['left-padding']}>- Добавлена новая директория иконок CRS</li>
              <li className={styles['left-padding']}>- Обновлен скрипт для генерации импортов иконок</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.19.1 - <span className={styles.date}>05.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .
              <li className={styles['left-padding']}>
                - Изменено отображение Tooltip внутри компонента ComboBox в темной теме
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.19.0 - <span className={styles.date}>04.03.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-combobox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ComboBox
              </Link>
              .
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлен вызов onSelectedNode в компоненте TreeList при использовании checkableSimple
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.9 - <span className={styles.date}>28.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлен баг, при котором autofill использовал браузерные стили
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-breadcrumbs-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Breadcrumbs
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлен баг, при котором появлялся двойной тултип при использовании компонента Tooltip для обертки
              </li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-dropdown-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Dropdown
              </Link>
              .
              <li className={styles['left-padding']}>
                - Изменено отображение выпадающего списка с использованием Popper.js
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.8 - <span className={styles.date}>27.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Устранена циклическая зависимость между компонентами Table и Icon.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.7 - <span className={styles.date}>26.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-stepper-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Stepper
              </Link>
              .<li className={styles['left-padding']}>- Добавлены состояния hover и active</li>
              <li className={styles['left-padding']}>- Обновлены стили компонента, включая кнопки и бейджи</li>
              <li className={styles['left-padding']}>- Удалены неактуальные состояния</li>
              <li className={styles['left-padding']}>- Добавлены новые свойства для состояния active</li>
              <li className={styles['left-padding']}>- Обновлены тесты</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-pseudoinput-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                PseudoInput
              </Link>
              .
              <li className={styles['left-padding']}>
                - Улучшено выравнивание элементов для разных размеров компонента
              </li>
              <li className={styles['left-padding']}>
                - Добавлен Pick&lt;IBadgeProps&gt; для типизации пропсов бейджа внутри компонента
              </li>
            </li>
            <li>
              • Исправлен экспорт компонента{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.6 - <span className={styles.date}>26.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлена проблема в компоненте{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлены теги &lt;a&gt; на &lt;div&gt; в компонентах MenuItem и SubmenuItem для корректной работы с
                react-router и предотвращения нежелательных перенаправлений
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.5 - <span className={styles.date}>25.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено свойство компонента initialCheckedKeys, которое используется для установки начального
                состояния выбранных элементов
              </li>
              <li className={styles['left-padding']}>
                - Добавлено свойство компонента initialExpandedKeys - используется для установки начального состояния
                раскрытых элементов
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.4 - <span className={styles.date}>20.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                Top
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлен флаг lastInGroup для компонента Top. Флаг для отображения границы справа в последней колонке
                группы в таблице с группировкой в шапке таблицы
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.3 - <span className={styles.date}>20.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-pseudoinput-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                PseudoInput
              </Link>
              <li className={styles['left-padding']}>
                - Добавлены свойства fullWidth, suffix, badgeChildren и пропсы от компонента Badge (color, variant)
              </li>
              <li className={styles['left-padding']}>- Обновлены стили в соответствии с макетом</li>
              <li className={styles['left-padding']}>- Добавлен размер xs</li>
            </li>
            <li className={styles['left-padding']}>- Компонент Chip отмечен как deprecated!</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.2 - <span className={styles.date}>19.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-pagination-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Pagination
              </Link>
              .
              <li className={styles['left-padding']}>
                - Изменены цвета кнопок-стрелочек для переключения между страницами
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.1 - <span className={styles.date}>19.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
              <li className={styles['left-padding']}>
                - Изменено отображение выпадающего списка с использованием Popper.js
              </li>
            </li>
            <li>
              • Обновлены компоненты{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                Top, Cell
              </Link>
              .<li className={styles['left-padding']}>- Изменена логика работы стилей компонентов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.18.0 - <span className={styles.date}>14.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-treelist-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TreeList
              </Link>
              .
              <li className={styles['left-padding']}>
                - Реализован древовидный список на основе библиотеки rc-tree с поддержкой чекбоксов (включая каскадное
                выделение)
              </li>
              <li className={styles['left-padding']}>- Поддержка drag-n-drop функциональности</li>
              <li className={styles['left-padding']}>
                - Кастомизация стилей узлов и поддержка правых контролов для узлов
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.17.0 - <span className={styles.date}>11.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link href="./?path=/docs/table-stories--docs" target="blank" className={styles['link-changelog']}>
                Table, Top, Cell, Row, Theader, Tfooter, Tbody
              </Link>
              .
              <li className={styles['left-padding']}>
                - Реализованы базовые компоненты таблицы: Table, Top, Cell, Row, Theader, Tfooter, Tbody
              </li>
              <li className={styles['left-padding']}>
                - Реализован headless ui подход к построению табличного компонента
              </li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
              <li className={styles['left-padding']}>
                - Улучшена логика работы placeholder и label. Теперь можно использовать одновременно placeholder и
                label. Подробнее в README к компоненту.
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.9 - <span className={styles.date}>04.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Оптимизирован компонент{' '}
              <Link
                href="./?path=/docs/components-tooltip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлена мемоизация для генерации уникального идентификатора тултипа
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.8 - <span className={styles.date}>03.02.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .<li className={styles['left-padding']}>- Переделаны div-элементы навигации на a-ссылки</li>
              <li className={styles['left-padding']}>- Обновлены стили</li>
              <li className={styles['left-padding']}>
                - Добавлена возможность открывать контекстное меню правой кнопкой и ссылки в новом окне средней кнопкой
                мыши
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.7 - <span className={styles.date}>27.01.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлена новая иконка MES (IconSpectatTelega)</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.6 - <span className={styles.date}>20.01.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-dropdown-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Dropdown
              </Link>
              .<li className={styles['left-padding']}>- Удалены иконки по умолчанию слева от элементов меню</li>
              <li className={styles['left-padding']}>- Обновлена логика работы DropdownMenuItem</li>
              <li className={styles['left-padding']}>- Актуализированы стили</li>
              <li className={styles['left-padding']}>- Добавлена типография по умолчанию</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.5 - <span className={styles.date}>14.01.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлен обработчик onChangeFavorites, позволяющий отслеживать изменения в списке избранного
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.4 - <span className={styles.date}>14.01.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Добавлены data-атрибуты в компоненты</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.3 - <span className={styles.date}>13.01.25</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые иконки MES и System</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.2 - <span className={styles.date}>28.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-togglebuttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ToggleButtonGroup
              </Link>
              .<li className={styles['left-padding']}>- Стили актуализированы в соответствии с макетом</li>
              <li className={styles['left-padding']}>- Удалено свойство status</li>
              <li className={styles['left-padding']}>- Изменена логика работы разделителя</li>
              <li className={styles['left-padding']}>- Изменены нейминги подкомпонентов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.1 - <span className={styles.date}>27.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-timepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                TimePicker
              </Link>
              .<li className={styles['left-padding']}>- Добавлена панель выбора времени при выборе периода</li>
              <li className={styles['left-padding']}>- Обновлены дочерние компоненты</li>
              <li className={styles['left-padding']}>- Добавлена реализация кнопки сброса onReset</li>
              <li className={styles['left-padding']}>- Добавлены data-атрибуты для удобной стилизации</li>
              <li className={styles['left-padding']}>
                - Исправлен баг, при котором при введении невалидного времени в периоде вызывалась ошибка
              </li>
              <li className={styles['left-padding']}>- Улучшена логика валидации значений при ручном вводе периода</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.16.0 - <span className={styles.date}>26.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-pdfpreview-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                PdfPreview
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.15.1 - <span className={styles.date}>24.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-filtertip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                FilterTip
              </Link>
              .<li className={styles['left-padding']}>- Изменен padding у основного компонента</li>
              <li className={styles['left-padding']}>- Изменен цвет текста в активном состоянии</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-autocomplete-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Autocomplete
              </Link>
              .<li className={styles['left-padding']}>- Исправлен баг с trim при точном совпадении</li>
              <li className={styles['left-padding']}>- Исправлена подсветка при наличии лишних пробелов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.15.0 - <span className={styles.date}>20.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-filtertip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Filter Tip
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.14.1 - <span className={styles.date}>19.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен баги в компоненте{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлено отображение иконки для сброса значения в многострочном поле ввода multiline
              </li>
              <li className={styles['left-padding']}>
                - Исправлена логика работы с placeholder, подробности добавлены в README
              </li>
              <li className={styles['left-padding']}>
                - Исправлены стили метки (label) и обновлены отступы для иконок внутри компонента
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.14.0 - <span className={styles.date}>18.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-legend-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Legend
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.13.2 - <span className={styles.date}>17.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Удалена анимация opacity в компоненте{' '}
              <Link
                href="./?path=/docs/components-tooltip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.13.1- <span className={styles.date}>16.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-inputrange-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                InputRange
              </Link>
              .<li className={styles['left-padding']}>- Стили актуализированы в соответствии с макетом</li>
              <li className={styles['left-padding']}>- Добавлена возможность управления процентами у ползунков</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-inputslider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                InputSlider
              </Link>
              .<li className={styles['left-padding']}>- Стили актуализированы в соответствии с макетом</li>
              <li className={styles['left-padding']}>- Добавлены label и проценты заполнения над компонентом</li>
              <li className={styles['left-padding']}>- Добавлена возможность управлять состоянием процентов</li>
              <li className={styles['left-padding']}>- Убраны проценты у ползунка</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-inputslider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Slider
              </Link>
              .<li className={styles['left-padding']}>- Стили актуализированы в соответствии с макетом</li>
              <li className={styles['left-padding']}>
                - Добавлены новые состояния для управления процентами в дочерних компонентах
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.13.0 - <span className={styles.date}>14.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-autocomplete-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Autocomplete
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.12.0 - <span className={styles.date}>12.12.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              . Обновлены типы, добавлены новые пропсы и изменена структура компонента.
              <li className={styles['left-padding']}>- Удалено свойство fill</li>
              <li className={styles['left-padding']}>- Изменено свойство variant</li>
              <li className={styles['left-padding']}>- Добавлены новое свойство color</li>
              <li className={styles['left-padding']}>- Добавлены data-атрибуты для удобной стилизации</li>
              <li className={styles['left-padding']}>- Актуализированы тесты</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.11.0 - <span className={styles.date}>06.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-illustration-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Illustration
              </Link>
              .
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-errorpage-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ErrorPage
              </Link>
              .<li className={styles['left-padding']}>- Заменены токены на статические значения</li>
            </li>
            <li>
              • Исправлен баг c z-index и отображением контента в компоненте{' '}
              <Link
                href="./?path=/docs/components-modal-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Modal
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}></div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.10.1 - <span className={styles.date}>02.12.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-link-info--docs" target="blank" className={styles['link-changelog']}>
                Link
              </Link>
              .<li className={styles['left-padding']}>- Обновлены отступы между иконками и текстом</li>
              <li className={styles['left-padding']}>- Добавлены data-атрибуты для упрощения кастомизации стилей</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.10.0 - <span className={styles.date}>01.12.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-snackbar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Snackbar
              </Link>
              .
              <li className={styles['left-padding']}>
                - Переименован prop close в onClose для соответствия общим правилам именования
              </li>
              <li className={styles['left-padding']}>
                - Удален prop variant в пользу нового prop type для унификации с другими компонентами
              </li>
              <li className={styles['left-padding']}>- Изменен prop color для поддержки новых вариантов отображения</li>
              <li className={styles['left-padding']}>
                - Добавлен prop showCountdown для отображения таймера автоматического закрытия
              </li>
              <li className={styles['left-padding']}>- Добавлен prop style для кастомизации стилей компонента</li>
              <li className={styles['left-padding']}>- Добавлен prop startIcon для отображения иконки статуса</li>
              <li className={styles['left-padding']}>- Добавлены data-атрибуты для упрощения кастомизации стилей</li>
              <li className={styles['left-padding']}>- Актуализированы стили в соответствии с новым дизайном</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.9.3 - <span className={styles.date}>27.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые иконки MES</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.9.2 - <span className={styles.date}>26.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .<li className={styles['left-padding']}>- Добавлена возможность включить оверлей при открытии подменю</li>
              <li className={styles['left-padding']}>
                - Добавлены возможность задать значение по умолчанию для раскрытия меню
              </li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-switch-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Switch
              </Link>
              .
              <li className={styles['left-padding']}>
                - Добавлены новые токены цветов, актуализированы и изменены стили
              </li>
              <li className={styles['left-padding']}>- Добавлены props style и color</li>
              <li className={styles['left-padding']}>- Обновлены тесты для новых цветов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.9.1 - <span className={styles.date}>25.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые иконки MES</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.9.0 - <span className={styles.date}>22.11.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменены компоненты{' '}
              <Link
                href="./?path=/docs/components-badge-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Badge
              </Link>
              , Chip ,{' '}
              <Link
                href="./?path=/docs/components-checkbox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Checkbox
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-radio-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Radio
              </Link>
              .<li className={styles['left-padding']}>- Добавлен пропс style для кастомизации стилей компонентов.</li>
              <li className={styles['left-padding']}>- Изменён пропс color в соответствии с новыми требованиями.</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.8.2- <span className={styles.date}>13.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен баг в компоненте{' '}
              <Link
                href="./?path=/docs/components-spinner-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Spinner
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлено отображение компонента в растянутом контейнере, когда фон и иконка разъезжались
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.8.1 - <span className={styles.date}>15.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-alert-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Alert
              </Link>
              .<li className={styles['left-padding']}>- Актуализированы стили в соответствии макету</li>
              <li className={styles['left-padding']}>- Заменена иконка закрытия Alert</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-draganddrop-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DragAndDrop
              </Link>
              .<li className={styles['left-padding']}>- Актуализированы стили в соответствии макету</li>
            </li>
            <li>
              • Исправлен баг в компоненте{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлено поведение полосы прокрутки в TimeSelector для браузеров Mozilla
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.8.0 - <span className={styles.date}>13.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-status-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Status
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.7.3 - <span className={styles.date}>11.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменены компонент{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .<li className={styles['left-padding']}>- Добавлен props error в DatePicker</li>
            </li>
            <li>
              • Исправлен компонент{' '}
              <Link href="./?path=/docs/components-tabs-info--docs" target="blank" className={styles['link-changelog']}>
                Tabs
              </Link>
              .<li className={styles['left-padding']}>- Исправлено значение z-index для компонента</li>
            </li>
            <li>
              • Изменены компоненты List и ListItem.
              <li className={styles['left-padding']}>- Актуализированы внешние отступы для ListItem</li>
              <li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.7.2 - <span className={styles.date}>11.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлена типизация в компонентах DatePicker и SimpleSelect</li>
            <li>
              • Исправлен баг в компоненте{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .<li className={styles['left-padding']}>- Исправлено наложение placeholder и label в браузере Firefox</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.7.1 - <span className={styles.date}>08.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-pagination-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Pagination
              </Link>
              .<li className={styles['left-padding']}>- Испралвлен цвет троеточия между выбором страниц</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.7.0 - <span className={styles.date}>07.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-pagination-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Pagination
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.6.3 - <span className={styles.date}>07.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .<li className={styles['left-padding']}>- Изменены стили Sidebar</li>
              <li className={styles['left-padding']}>- Добавлены новые токены цветов для Sidebar</li>
              <li className={styles['left-padding']}>- Изменена логика для SubmenuItem в Sidebar</li>
              <li className={styles['left-padding']}>- Добавлен отдельный hover для иконок в Sidebar</li>
              <li className={styles['left-padding']}>
                - Изменена логика для MenuItem в горизонтальном и вертикальном Sidebar
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.6.2 - <span className={styles.date}>05.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен баг в компоненте{' '}
              <Link
                href="./?path=/docs/components-splitter-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Splitter
              </Link>
              <li className={styles['left-padding']}>- Исправлены отступы между компонентом и его пропсами</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.6.1 - <span className={styles.date}>05.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен баг в компоненте{' '}
              <Link
                href="./?path=/docs/components-alert-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Alert
              </Link>
              <li className={styles['left-padding']}>- Исправлено отображение кнопки закрытия в компоненте</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.6.0 - <span className={styles.date}>02.11.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-splitter-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Splitter
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.22 - <span className={styles.date}>30.10.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-breadcrumbs-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Breadcrumbs
              </Link>
              .<li className={styles['left-padding']}>- Изменена архитектура компонента</li>
              <li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Добавлен новый компонент Crumb</li>
              <li className={styles['left-padding']}>
                - Исправлена ситуация, когда при наведении на элементы списка, ховер-эффект неправильно обрабатывался в
                хлебных крошках
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.21 - <span className={styles.date}>24.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-skeletonloader-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SkeletonLoader
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.20 - <span className={styles.date}>18.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-attachfiles-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                AttachFiles
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Актуализированы стили компонента в соответствии с Figma</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.19 - <span className={styles.date}>17.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлены стили размеров в компоненте{' '}
              <Link
                href="./?path=/docs/components-modal-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Modal
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.18 - <span className={styles.date}>15.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Удалены неиспользуемые папки в иконках</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.17 - <span className={styles.date}>14.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .<li className={styles['left-padding']}>- Исправлена проблема с отображением длинного label в Input</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.16 - <span className={styles.date}>09.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые иконки NLMK One и MES</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.15 - <span className={styles.date}>04.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-tabs-info--docs" target="blank" className={styles['link-changelog']}>
                Tabs
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов для Tabs</li>
              <li className={styles['left-padding']}>
                - Добавлен новый props: scrollable (позволяет прокручивать вкладки)
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.14 - <span className={styles.date}>02.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-header-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Header
              </Link>
              .<li className={styles['left-padding']}>- Добавлен props children, расположенный после title</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.13 - <span className={styles.date}>01.10.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-divider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Divider
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов для Divider</li>
              <li className={styles['left-padding']}>
                - Исправлены баги в Spinner и ProgressBar, когда проценты переносились на следующую строку
              </li>
              <li className={styles['left-padding']}>
                - Актуализированы компоненты Spinner, Divider и ProgressBar согласно макетам
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.12 - <span className={styles.date}>26.09.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-tooltip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Изменен стиль компонента согласно макетам</li>
              <li className={styles['left-padding']}>- Удалены !important в стилях и настроена специфичность</li>
              <li className={styles['left-padding']}>
                - Стили теперь так же применены к дополнительному render&apos;у
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.11 - <span className={styles.date}>25.09.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-draganddrop-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DragnAndDrop
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Изменен стиль компонента согласно макетам</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.10 - <span className={styles.date}>17.09.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .
              <li className={styles['left-padding']}>
                - Исправлена логика работы с часами в компоненте DatePicker. Теперь корректно обрабатываются случаи,
                когда enabledHourFrom меньше, чем enabledHourTo (такое может быть, если enabledFrom и enabledTo
                находятся в разных днях).
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.9 - <span className={styles.date}>14.09.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-switch-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Switch
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Изменен стиль компонента согласно макетам</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.8 - <span className={styles.date}>12.09.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .{' '}
              <li className={styles['left-padding']}>
                - Обновлены типы, добавлены новые пропсы и изменена структура компонента
              </li>
              <li className={styles['left-padding']}>- Изменены варианты свойства variant и fill</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-spinner-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Spinner
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Изменен стиль компонента согласно макетам</li>
              <li className={styles['left-padding']}>- Добавлен новое свойство: progressPercentage</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.7 - <span className={styles.date}>11.09.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент Select .
              <li className={styles['left-padding']}>
                - Добавлен флаг isClearInputOnSelect для удаления содержимого Input после выбора
              </li>
            </li>
            <li>
              • Обновлён компонент{' '}
              <Link
                href="./?path=/docs/components-accordion-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Accordion
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Добавлен эффект hover и disabled</li>
              <li className={styles['left-padding']}>- Фикс расположения иконок и текста</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.6 - <span className={styles.date}>08.09.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлён компонент{' '}
              <Link
                href="./?path=/docs/components-progressbar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ProgressBar
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
            </li>
            <li>
              • Обновлён компонент{' '}
              <Link
                href="./?path=/docs/components-imagepicture-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ImagePicture
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Изменен стиль компонента согласно макетам</li>
            </li>
            <li>
              • Обновлён компонент{' '}
              <Link href="./?path=/docs/components-card-info--docs" target="blank" className={styles['link-changelog']}>
                Card
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Изменен стиль компонента согласно макетам</li>
            </li>
            <li>
              • Обновлён компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .<li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
              <li className={styles['left-padding']}>- Изменен цвет иконок по умолчанию</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.5 - <span className={styles.date}>31.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлён компонент{' '}
              <Link
                href="./?path=/docs/components-slidetoggle-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SlideToggle
              </Link>
              .<li className={styles['left-padding']}>- Изменены отступы</li>
              <li className={styles['left-padding']}>- Добавлена новая story</li>
              <li className={styles['left-padding']}>- Добавлены новые токены цветов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.4 - <span className={styles.date}>30.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link href="./?path=/docs/components-link-info--docs" target="blank" className={styles['link-changelog']}>
                Link
              </Link>
              .<li className={styles['left-padding']}>- Изменены цвета компонента</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.3 - <span className={styles.date}>29.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлены баги внутри компонентов.
              <li className={styles['left-padding']}>- Modal</li>
              <li className={styles['left-padding']}>- Tooltip</li>
              <li className={styles['left-padding']}>- Button</li>
              <li className={styles['left-padding']}>- Tabs</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.2 - <span className={styles.date}>28.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-avatar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Avatar
              </Link>
              .<li className={styles['left-padding']}>- Добавлен размер 3xl для Avatar</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.1 - <span className={styles.date}>23.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-segmentbuttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SegmentButtonGroup
              </Link>
              .<li className={styles['left-padding']}>- Изменен цвет обводки кнопок</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.5.0 - <span className={styles.date}>22.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-segmentbuttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SegmentButtonGroup
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.4.1 - <span className={styles.date}>19.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-pseudoinput-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                PseudoInput
              </Link>
              .<li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-radio-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Radio
              </Link>
              .<li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.4.0 - <span className={styles.date}>16.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .<li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-timepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Timepicker
              </Link>
              .<li className={styles['left-padding']}>- Добавлены свойства: reset, onReset</li>
              <li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Datepicker
              </Link>
              .<li className={styles['left-padding']}>- Добавлены свойства: reset, onReset</li>
              <li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
            <li>
              • Обновлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .<li className={styles['left-padding']}>- Добавлены свойства: reset, onReset</li>
              <li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.3.3 - <span className={styles.date}>14.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент Select .
              <li className={styles['left-padding']}>
                - Добавлен флаг autoSelectSingleOnEnter для автоматического выбора по Enter, если найдена 1 опция
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.3.2 - <span className={styles.date}>13.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-drawer-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Drawer
              </Link>
              .<li className={styles['left-padding']}>- Обновлены токены цветов</li>
            </li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-modal-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Modal
              </Link>
              .<li className={styles['left-padding']}>- Обновлены токены цветов</li>
              <li className={styles['left-padding']}>- Обновлен стиль overlay</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.3.1 - <span className={styles.date}>12.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-dropdown-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Dropdown
              </Link>
              .<li className={styles['left-padding']}>- Удалены свойства: startIcon, buttonText</li>
              <li className={styles['left-padding']}>
                - Добавлено свойство: buttonChildren для контента внутри кнопки компнента
              </li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.2.1 - <span className={styles.date}>09.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлена генерация токенов темной темы.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.2.0 - <span className={styles.date}>08.08.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-stepper-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Stepper
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.1.0 - <span className={styles.date}>07.08.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-alert-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Alert
              </Link>
              <li className={styles['left-padding']}>- Изменен props color и размеры шрифтов</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v2.0.0 - <span className={styles.date}>05.08.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>• Переход на новые цвета DS 3.0</li>
            <li>
              • Изменен компонент{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              . Обновлены типы, добавлены новые пропсы и изменена структура компонента.
              <li className={styles['left-padding']}>- Добавлены свойства: startBadge, endBadge</li>
              <li className={styles['left-padding']}>- Удалено свойство: badge</li>
              <li className={styles['left-padding']}>- Изменены варианты свойства variant</li>
              <li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
            <li>
              • Обновлен компонент Chip . Добавлены новые пропсы и изменена структура компонента.
              <li className={styles['left-padding']}>- Изменено свойство color по умолчанию</li>
              <li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
            <li>
              • Модифицирован компонент{' '}
              <Link
                href="./?path=/docs/components-badge-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Badge
              </Link>
              . Обновлены типы и добавлены новые варианты отображения.
              <li className={styles['left-padding']}>- Изменены варианты свойства color</li>
              <li className={styles['left-padding']}>- Изменены цвета и размеры шрифтов</li>
            </li>
            <li>
              • Улучшен компонент{' '}
              <Link
                href="./?path=/docs/components-typography-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Typography
              </Link>
              . Добавлены новые пропсы для управления стилями.
              <li className={styles['left-padding']}>- Изменено поведение свойства color и его варианты</li>
              <li className={styles['left-padding']}>- Добавлены новые варинты типографии</li>
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.8 - <span className={styles.date}>26.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Обновлена библиотека react-tooltip.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.7 - <span className={styles.date}>25.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Добавлены новые переменные цветов.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.6 - <span className={styles.date}>24.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена иконка в компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li className={styles['left-padding']}>- ListDelete</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.5 - <span className={styles.date}>23.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена иконка в компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li className={styles['left-padding']}>- Signal</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.4 - <span className={styles.date}>17.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлены стили OptionItem для компонента{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.3 - <span className={styles.date}>16.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлено свойство indicator, оно отвечает за визуальное отображение индикатора в уведомлении для
              компонента{' '}
              <Link
                href="./?path=/docs/components-snackbar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Snackbar
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.2 - <span className={styles.date}>15.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлена работа backdrop (теперь реагирует непосредственно на нажатие) для компонента{' '}
              <Link
                href="./?path=/docs/components-modal-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Modal
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.1 - <span className={styles.date}>13.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен бесконечный скролл при выборе времени{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.9.0 - <span className={styles.date}>10.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-simpleselect-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SimpleSelect
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.16 - <span className={styles.date}>01.07.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена возможность добавления стилей к всплывающему окну{' '}
              <Link
                href="./?path=/docs/components-tooltip-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.15 - <span className={styles.date}>27.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлены баги отображения компонента{' '}
              <Link
                href="./?path=/docs/components-tooltip-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
            </li>
            <li>
              • Добавлена иконка в компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li className={styles['left-padding']}>- ACACriticalityAnalysis</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.14 - <span className={styles.date}>24.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена иконка в компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li className={styles['left-padding']}>- Modelling</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.13 - <span className={styles.date}>21.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен баг out of memory компонента DateTime, который используется внутри{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.12 - <span className={styles.date}>18.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлена ширина меню компонента Select .</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.11 - <span className={styles.date}>13.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен callback, вызываемый при изменении панели дней, месяца, квартала или года внутри компонента{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.10 - <span className={styles.date}>12.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена иконка в компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li className={styles['left-padding']}>- Formula</li>
            <li>• Исправлен тип кнопки в компоненте Select .</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.9 - <span className={styles.date}>07.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлена иллюстрация для компонента{' '}
              <Link
                href="./?path=/docs/components-errorpage-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ErrorPage
              </Link>
              .
            </li>
            <li>• Исправлен hover для компонента Select .</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.8 - <span className={styles.date}>03.06.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена кнопка сброса для компонента{' '}
              <Link
                href="./?path=/docs/components-input-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.7 - <span className={styles.date}>30.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены иконки в компонент{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li className={styles['left-padding']}>- IdentificationOutlined</li>
            <li className={styles['left-padding']}>- MatrixOutlined</li>
            <li className={styles['left-padding']}>- RMRecommendationOutlined</li>
            <li className={styles['left-padding']}>- ASIImplementationOutlined</li>
            <li className={styles['left-padding']}>- HeartOutlined</li>
            <li>
              • Удален отступ иконки справа в компоненте{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.6 - <span className={styles.date}>24.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен outline border и его позиционирование для компонента{' '}
              <Link
                href="./?path=/docs/components-badge-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Badge
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.5 - <span className={styles.date}>23.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена возможность использовать Badge в компоненте{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li>
              • Добавлен размер xs для компонента{' '}
              <Link
                href="./?path=/docs/components-badge-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Badge
              </Link>
              .
            </li>
            <li>
              • Исправлено добавление JSX.Element для title и description{' '}
              <Link
                href="./?path=/docs/components-draganddrop-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DragAndDrop
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.4 - <span className={styles.date}>22.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/ClickAwayListener"
                target="blank"
                className={styles['link-changelog']}
              >
                ClickAwayListener
              </Link>
            </li>
            <li className={styles['left-padding']}>
              - Компонент может принимать массив рефов в проп excludeRef для исключения элементов из обработки кликов
              вне компонента.
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.3 - <span className={styles.date}>20.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлен скроллбар в компоненте Select .</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.2 - <span className={styles.date}>19.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена возможность изменять тип события в компоненте{' '}
              <Link
                href="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/ClickAwayListener"
                target="blank"
                className={styles['link-changelog']}
              >
                ClickAwayListener
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.1 - <span className={styles.date}>17.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлено нижнее подчеркивание в компоненте{' '}
              <Link href="./?path=/docs/components-link-info--docs" target="blank" className={styles['link-changelog']}>
                Link
              </Link>
              .
            </li>
          </ul>
        </div>

        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.8.0 - <span className={styles.date}>16.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-drawer-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Drawer
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.7.1 - <span className={styles.date}>15.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен клик по иконкам в DragAndDrop{' '}
              <Link
                href="./?path=/docs/components-draganddrop-stories--dnd-small-icon"
                target="blank"
                className={styles['link-changelog']}
              >
                Dnd Small Icon
              </Link>
              .
            </li>
            <li>
              • Исправлено поведение при hover эффекте на{' '}
              <Link
                href="./?path=/docs/components-avatar-stories--avatar-with-special-badge"
                target="blank"
                className={styles['link-changelog']}
              >
                Avatar with special badge
              </Link>
              .
            </li>
            <li>
              • Исправлено смещение чекбокса с label{' '}
              <Link
                href="./?path=/docs/components-checkbox-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Checkbox
              </Link>
              .
            </li>
            <li>
              • Исправлена реакция disabled checkbox на hover{' '}
              <Link
                href="./?path=/docs/components-checkbox-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Checkbox
              </Link>
              .
            </li>
            <li>
              • Исправлен цвет спиннера с иконкой{' '}
              <Link
                href="./?path=/docs/components-spinner-stories--spinner-with-icon"
                target="blank"
                className={styles['link-changelog']}
              >
                Spinner with icon
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.7.0 - <span className={styles.date}>14.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-slidetoggle-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SlideToggle
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.6.1 - <span className={styles.date}>13.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены иконки DplayersOutlined, PeopleCheckDoneFilled, DplayersFilled в{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.6.0 - <span className={styles.date}>08.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-errorpage-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ErrorPage
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.9 - <span className={styles.date}>07.05.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлено поведение withPortal и ClickAwayListener в компоненте Select .</li>
            <li>
              • Исправлено поведение при hover эффекте в состоянии disabled компонента{' '}
              <Link
                href="./?path=/docs/components-inputslider-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                InputSlider
              </Link>
              ,{' '}
              <Link
                href="./?path=/docs/components-inputrange-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                InputRange
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.8 - <span className={styles.date}>26.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен тип свойства name и добавлен обработчик ошибки в компоненте{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li>
              • Добавлено свойство name для{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>{' '}
              и Select .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.7 - <span className={styles.date}>24.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены иконки FilterSortAscendedFilled, FilterSortAscendedOutlined, HeartFilled, ResizingOutlined в{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.6 - <span className={styles.date}>19.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-grid-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Grid
              </Link>
              .
            </li>
            <li>
              • Доработана логики отступов в компоненте{' '}
              <Link href="./?path=/docs/components-box-info--docs" target="blank" className={styles['link-changelog']}>
                Box
              </Link>
              .
            </li>
            <li>
              • Добавлен пропс colored для обозначения измененного значения в компоненте{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.5 - <span className={styles.date}>10.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлена логика работы withPortal в компоненте Select .</li>
            <li>
              • Добавлена возможность переноса длинного заголовка в компоненте{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.4 - <span className={styles.date}>09.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Переработана логика и добавлено свойство clickable в компоненте{' '}
              <Link
                href="./?path=/docs/components-tooltip-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
            </li>
            <li>
              • Добавлено свойство color для компонента{' '}
              <Link
                href="./?path=/docs/components-box-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Box
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.3 - <span className={styles.date}>08.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлено позиционирование иконки внутри компонента{' '}
              <Link
                href="./?path=/docs/components-checkbox-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Checkbox
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.2 - <span className={styles.date}>05.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Добавлена новая версия токенов.</li>
            <li>
              • Исправлены отступы для компонента{' '}
              <Link
                href="./?path=/docs/components-divider-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Divider
              </Link>
              .
            </li>
            <li>
              • Исправлен label для компонента{' '}
              <Link
                href="./?path=/docs/components-checkbox-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Checkbox
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.1 - <span className={styles.date}>04.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен label для компонента{' '}
              <Link
                href="./?path=/docs/components-radio-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Radio
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.5.0 - <span className={styles.date}>03.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-box-stories--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Box
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.11 - <span className={styles.date}>02.04.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлены стили компонента{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                SideBar
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.10 - <span className={styles.date}>01.04.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлен компонент Select . Компонент стал контролируемым.</li>
            <li>• Обновленный компонент Select содержит:</li>
            <li className={styles['left-padding']}>- Анимированную иконку раскрытия</li>
            <li className={styles['left-padding']}>- Настраиваемый скроллбар</li>
            <li className={styles['left-padding']}>- Автофокус на активном элементе</li>
            <li className={styles['left-padding']}>- Дополнительные иконки и описания</li>
            <li className={styles['left-padding']}>- Улучшенное выделение всех элементов</li>
            <li className={styles['left-padding']}>- Поддержка множественного выбора</li>
            <li className={styles['left-padding']}>- Визуальные подсказки: подсветка и бейджи</li>
            <li className={styles['left-padding']}>- Дизайн &quot;Незаметный&quot; (stealthy)</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.9 - <span className={styles.date}>28.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлено выравнивание текста у компонента{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.8 - <span className={styles.date}>27.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлены отступы у компонента{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .
            </li>
            <li>
              • ДС-2.0 не конролирует размер иконки в компоненте{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .
            </li>
            <li>
              • Добавлена опция disableBackdropClick для компонента{' '}
              <Link
                href="./?path=/docs/components-modal-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Modal
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.7 - <span className={styles.date}>26.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлена иконка Player Stop для компонента{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>{' '}
              и исправлен{' '}
              <Link
                href="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Icon"
                target="blank"
                className={styles['link-changelog']}
              >
                Readme
              </Link>{' '}
              в нем.
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.6 - <span className={styles.date}>25.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен бордер компонента{' '}
              <Link
                href="./?path=/docs/components-radio-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Radio
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.5 - <span className={styles.date}>22.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-radio-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Radio
              </Link>{' '}
              согласно дизайну.
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.4 - <span className={styles.date}>21.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлено переключение компонента{' '}
              <Link
                href="./?path=/docs/components-switch-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Switch
              </Link>
              , если на странице их несколько.
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.3 - <span className={styles.date}>20.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлен компонент{' '}
              <Link
                href="./?path=/docs/components-switch-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Switch
              </Link>
              . Компонент стал контролируемым.
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.2 - <span className={styles.date}>15.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены иконки MES, Metallurgy{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.1 - <span className={styles.date}>12.03.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены иконки MES, SPEP{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
            <li>
              • Добавлен аттрибут id с датой в контейнер с днём в компоненте{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .
            </li>
            <li>
              • Исправлено отображение иконки в{' '}
              <Link
                href="./?path=/docs/components-alert-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Alert
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.4.0 - <span className={styles.date}>04.03.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-sidebar-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Sidebar
              </Link>
              .
            </li>
            <li>
              • Исправлены отступы в компоненте{' '}
              <Link
                href="./?path=/docs/components-switch-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Switch
              </Link>
              .
            </li>
            <li>
              • Исправлен баг с отображением label поверх placeholder в компоненте{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
            </li>
            <li>
              • Добавлена возможность вставлять элементы в аргумент helperText{' '}
              <Link
                href="./?path=/docs/components-input-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Input
              </Link>
              .
            </li>
            <li>
              • Исправлены варианты кнопок{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .
            </li>
            <li>
              • Добавлен тип заливки в кнопках{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .
            </li>
            <li>
              • Исправлено присвоение значений badge{' '}
              <Link
                href="./?path=/docs/components-button-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Button
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.3.1 - <span className={styles.date}>28.02.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлены переменные токенов для компонента{' '}
              <Link
                href="./?path=/docs/components-checkbox-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Checkbox
              </Link>{' '}
              и{' '}
              <Link
                href="./?path=/docs/components-tooltip-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Tooltip
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.3.0 - <span className={styles.date}>27.02.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлены переменные токенов и работа внутри компонентов.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.2.2 - <span className={styles.date}>19.02.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлено отображение статуса в компоненте Card, добавлено состояние default.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.2.1 - <span className={styles.date}>15.02.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены новые иконки для таблиц{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.2.0 - <span className={styles.date}>09.02.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлены иконки для компонента{' '}
              <Link href="./?path=/docs/components-icon-info--docs" target="blank" className={styles['link-changelog']}>
                Icon
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.1.3 - <span className={styles.date}>02.02.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлено поведение action для компонента{' '}
              <Link
                href="./?path=/docs/components-alert-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Alert
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.1.2 - <span className={styles.date}>25.01.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Реализована возможность добавить CSS класс для компонента Select.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.1.1 - <span className={styles.date}>22.01.24</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Исправлена работа компонента{' '}
              <Link
                href="./?path=/docs/components-datepicker-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DatePicker
              </Link>
              .
            </li>
            <li>• Удалены ненужные зависимости из package.json.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.1.0 - <span className={styles.date}>17.01.24</span>
            <Badge variant="outline" color="warning">
              Breaking Changes
            </Badge>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-togglebuttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ToggleButtonGroup
              </Link>
              .
            </li>
            <li>
              • Сделан рефакторинг компонента{' '}
              <Link href="./?path=/docs/components-tabs-info--docs" target="blank" className={styles['link-changelog']}>
                Tabs
              </Link>{' '}
              , теперь он использует подход compound pattern.
            </li>
            <li>
              • Добавлен компонент
              <Link
                href="./?path=/docs/components-draganddrop-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                DragAndDrop
              </Link>{' '}
              - Beta.
            </li>
            <li>• Добавлены иконки IconAddCircleOutline, DeleteBinOutlined.</li>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-buttongroup-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                ButtonGroup
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.0.2 - <span className={styles.date}>11.12.23</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Исправлены стили к компоненту Select.</li>
            <li>• Добавлена возможность добавить className к компоненту Link.</li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.0.1 - <span className={styles.date}>05.12.23</span>
          </Typography>
          <ul className={styles.list}>
            <li>
              • Добавлен компонент{' '}
              <Link
                href="./?path=/docs/components-modal-info--docs"
                target="blank"
                className={styles['link-changelog']}
              >
                Modal
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className={styles.history}>
          <Typography variant="Subheading3-Medium">
            v1.0.0 - <span className={styles.date}>01.12.23</span>
          </Typography>
          <ul className={styles.list}>
            <li>• Добавлены компоненты ядра дизайн системы.</li>
            <li>• Настройка сборки для выхода в Open Source.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
