import React from 'react';

import styles from '../examples/Example.module.scss';

import { loadExample } from '../../_storybook/loadExample';
import PreviewSkeleton from '../../_storybook/PreviewSkeleton';
import Scrollbar from '../../Scrollbar';
import Typography from '../../Typography';
import CompactTableExample from '../examples/CompactTable';
import compactTableSource from '../examples/CompactTable/index.tsx?raw';
import transferData from '../examples/CrossTableCellTransferExample/constants.ts?raw';
import transferSource from '../examples/CrossTableCellTransferExample/index.tsx?raw';
import SupplyRegistryExample from '../examples/SupplyRegistry';
import supplyRegistrySource from '../examples/SupplyRegistry/index.tsx?raw';
import TableComponentsExample from '../examples/TableComponents';
import TableWithTanStackExample from '../examples/TableDefault';
import Table from '../Table';

const loadTable = (load: () => Promise<{ default: React.ComponentType }>) => loadExample(load, 'table');

const CrossTableCellTransferExample = loadTable(() => import('../examples/CrossTableCellTransferExample'));
const DraggableColumnsIndicatorDndKitExample = loadTable(
  () => import('../examples/DraggableColumnsIndicatorDndKitExample')
);
const DraggableColumnsIndicatorRDndExample = loadTable(
  () => import('../examples/DraggableColumnsIndicatorRDndExample')
);
const DraggableRowsIndicatorDndKitExample = loadTable(() => import('../examples/DraggableRowsIndicatorDndKitExample'));
const DraggableRowsIndicatorRDndExample = loadTable(() => import('../examples/DraggableRowsIndicatorRDndExample'));
const EditableCellsTableExample = loadTable(() => import('../examples/EditableCellsTableExample'));
const ExpandableTableExample = loadTable(() => import('../examples/ExpandableTable'));
const FillCellTableExample = loadTable(() => import('../examples/FillCellTableExample'));
const FilterableMultiselectTableExample = loadTable(() => import('../examples/FilterableMultiselectTable'));
const FilterableTableExample = loadTable(() => import('../examples/FilteringTable'));
const GroupHeaderTableWithResizeExample = loadTable(() => import('../examples/GroupHeaderTableWithResize'));
const GroupingHeaderTableExample = loadTable(() => import('../examples/GroupingHeaderTable'));
const LocalStorageTableExample = loadTable(() => import('../examples/LocalStorageTableExample'));
const PinnedColumnsTableExample = loadTable(() => import('../examples/PinnedColumnsTableExample'));
const RowHighlightExamples = loadTable(() => import('../examples/RowHighlightExamples'));
const SelectableTableExample = loadTable(() => import('../examples/SelectableTable'));
const SelectableTableWithGroupingHeaderExample = loadTable(
  () => import('../examples/SelectableTableWithGroupingHeader')
);
const SelectableTableWithPaginationExample = loadTable(() => import('../examples/SelectableTableWithPagination'));
const SelectableTableWithVirtualizationExample = loadTable(
  () => import('../examples/SelectableTableWithVirtualization')
);
const SettingsTableExample = loadTable(() => import('../examples/SettingsTableExample'));
const SortableTableExample = loadTable(() => import('../examples/SortingTable'));
const SortingPaginationExample = loadTable(() => import('../examples/CommonTableExample'));
const SwapCellsTableExample = loadTable(() => import('../examples/SwapCellsTableExample'));
const TableWithStickyHeader = loadTable(() => import('../examples/TableWithStickyHeader'));
const VirtualizedTableWithDynamicRowHeightExample = loadTable(
  () => import('../examples/VirtualizedTableWithDynamicRowHeight')
);
const VirtualizedTableWithHorizontalVirtualizationExample = loadTable(
  () => import('../examples/VirtualizedTableColumns')
);

const withTableLayout = (Story: React.ComponentType, { parameters }: { parameters: { fullWidthTable?: boolean } }) => (
  <div className={styles.story} data-full-width={parameters.fullWidthTable || undefined}>
    <React.Suspense fallback={<PreviewSkeleton kind="table" />}>
      <Story />
    </React.Suspense>
  </div>
);

export default {
  title: 'Table/Stories',
  component: Table,
  parameters: { layout: 'fullscreen' },
  decorators: [withTableLayout]
};

const hiddenControlsParams = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const BasicTable = () => <TableWithTanStackExample />;
BasicTable.storyName = 'Таблица по умолчанию';
BasicTable.parameters = hiddenControlsParams;

export const CompactTable = () => (
  <section className={styles.compactExample}>
    <Typography variant="Subheading3-Medium">Остатки металлопроката</Typography>
    <Scrollbar className={styles.tableContainer}>
      <CompactTableExample />
    </Scrollbar>
  </section>
);
CompactTable.storyName = 'Таблица с компактными строками (32 px)';
CompactTable.parameters = {
  ...hiddenControlsParams,
  docs: {
    description: { story: 'Для плотных реестров задайте size="xs" заголовкам Top и ячейкам Cell.' },
    source: { code: compactTableSource.replace("'@components/Table'", "'@nlmk/ds-2.0/Table'") }
  }
};

export const CellStates = (args: React.ComponentProps<typeof TableComponentsExample>) => (
  <Scrollbar className={styles.tableContainer}>
    <TableComponentsExample {...args} />
  </Scrollbar>
);
CellStates.storyName = 'Состояния ячеек';
CellStates.args = { size: 'm' };
CellStates.argTypes = { size: { options: ['m', 's', 'xs'], control: 'inline-radio' } };

export const SupplyRegistry = (args: React.ComponentProps<typeof SupplyRegistryExample>) => (
  <SupplyRegistryExample key={args.initialState} {...args} />
);
SupplyRegistry.args = { initialState: 'ready' };
SupplyRegistry.argTypes = { initialState: { options: ['ready', 'empty', 'error'], control: 'radio' } };
SupplyRegistry.storyName = 'Реестр поставок и массовое назначение';
SupplyRegistry.parameters = {
  docs: { source: { code: supplyRegistrySource.replace("'@components/index'", "'@nlmk/ds-2.0'") } }
};

export const StickyHeader = () => <TableWithStickyHeader />;
StickyHeader.storyName = 'Таблица с закрепленным заголовком';
StickyHeader.parameters = hiddenControlsParams;

export const VirtualizedTableWithDynamicRowHeight = () => <VirtualizedTableWithDynamicRowHeightExample />;
VirtualizedTableWithDynamicRowHeight.storyName = 'Виртуализированная таблица с динамической высотой строк';
VirtualizedTableWithDynamicRowHeight.parameters = hiddenControlsParams;

export const VirtualizedTableWithHorizontalVirtualization = () => (
  <VirtualizedTableWithHorizontalVirtualizationExample />
);
VirtualizedTableWithHorizontalVirtualization.storyName = 'Таблица с горизонтальной виртуализацией';
VirtualizedTableWithHorizontalVirtualization.parameters = hiddenControlsParams;

export const FilterableTable = () => <FilterableTableExample />;
FilterableTable.storyName = 'Таблица с фильтрами, сортировкой и возможностью изменения ширины столбцов';
FilterableTable.parameters = hiddenControlsParams;

export const FilterableMultiselectTable = () => <FilterableMultiselectTableExample />;
FilterableMultiselectTable.storyName = 'Таблица с фильтрами мультивыбора';
FilterableMultiselectTable.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const SortableTable = () => <SortableTableExample />;
SortableTable.storyName = 'Таблица с сортировкой и возможностью изменения ширины столбцов';
SortableTable.parameters = hiddenControlsParams;

export const ExpandableTable = () => <ExpandableTableExample />;
ExpandableTable.storyName = 'Таблица с раскрывающимися строками';
ExpandableTable.parameters = hiddenControlsParams;

export const GroupingHeaderTable = () => <GroupingHeaderTableExample />;
GroupingHeaderTable.storyName = 'Таблица с группировкой и заголовками';
GroupingHeaderTable.parameters = hiddenControlsParams;

export const GroupHeaderTableWithResize = () => <GroupHeaderTableWithResizeExample />;
GroupHeaderTableWithResize.storyName = 'Таблица с группировкой и заголовками с возможностью изменения ширины столбцов';
GroupHeaderTableWithResize.parameters = { ...hiddenControlsParams, fullWidthTable: true };

export const TableWithSettings = () => <SettingsTableExample />;
TableWithSettings.storyName = 'Таблица с настройками колонок';
TableWithSettings.parameters = hiddenControlsParams;

export const SelectableTable = () => <SelectableTableExample />;
SelectableTable.storyName = 'Таблица с выбором строк';
SelectableTable.parameters = hiddenControlsParams;

export const SelectableTableWithPagination = () => <SelectableTableWithPaginationExample />;
SelectableTableWithPagination.storyName = 'Таблица с выбором строк и пагинацией';
SelectableTableWithPagination.parameters = hiddenControlsParams;

export const SelectableTableWithGroupingHeader = () => <SelectableTableWithGroupingHeaderExample />;
SelectableTableWithGroupingHeader.storyName = 'Таблица с выбором строк и многоуровневой шапкой';
SelectableTableWithGroupingHeader.parameters = hiddenControlsParams;

export const SelectableTableWithVirtualization = () => <SelectableTableWithVirtualizationExample />;
SelectableTableWithVirtualization.storyName = 'Таблица с выбором строк и виртуализацией';
SelectableTableWithVirtualization.parameters = hiddenControlsParams;

export const CommonTableWithPaginationAndSortingUsage = () => <SortingPaginationExample />;
CommonTableWithPaginationAndSortingUsage.storyName =
  'Переиспользуемый компонент таблицы с пагинацией и сортировкой из проекта на основе TanStack';
CommonTableWithPaginationAndSortingUsage.parameters = hiddenControlsParams;

export const LocalStorageTable = () => <LocalStorageTableExample />;
LocalStorageTable.storyName = 'Таблица с сохранением настроек в localStorage';
LocalStorageTable.parameters = hiddenControlsParams;

export const PinnedColumnsTable = () => <PinnedColumnsTableExample />;
PinnedColumnsTable.storyName = 'Таблица с закрепленными столбцами и горизонтальным скроллом';
PinnedColumnsTable.parameters = hiddenControlsParams;

export const EditableCellsTable = () => <EditableCellsTableExample />;
EditableCellsTable.storyName = 'Таблица с интерактивными элементами ввода в ячейках';
EditableCellsTable.parameters = hiddenControlsParams;

export const RowHighlight = () => <RowHighlightExamples />;
RowHighlight.storyName = 'Варианты подсветки строк';
RowHighlight.parameters = hiddenControlsParams;

type DragExampleArgs = { library: 'dnd-kit' | 'react-dnd' };
const libraryControl = { library: { name: 'Библиотека', options: ['dnd-kit', 'react-dnd'], control: 'radio' } };

export const DraggableRowsTableIndicatorRDnd = ({ library }: DragExampleArgs) =>
  library === 'dnd-kit' ? <DraggableRowsIndicatorDndKitExample /> : <DraggableRowsIndicatorRDndExample />;
DraggableRowsTableIndicatorRDnd.storyName = 'Перестановка строк';
DraggableRowsTableIndicatorRDnd.args = { library: 'react-dnd' };
DraggableRowsTableIndicatorRDnd.argTypes = libraryControl;

export const DraggableColumnsTableIndicatorRDnd = ({ library }: DragExampleArgs) =>
  library === 'dnd-kit' ? <DraggableColumnsIndicatorDndKitExample /> : <DraggableColumnsIndicatorRDndExample />;
DraggableColumnsTableIndicatorRDnd.storyName = 'Перестановка столбцов';
DraggableColumnsTableIndicatorRDnd.args = { library: 'react-dnd' };
DraggableColumnsTableIndicatorRDnd.argTypes = libraryControl;

export const FillCellTable = () => <FillCellTableExample />;
FillCellTable.storyName = 'Таблица с автозаполнением ячеек';
FillCellTable.parameters = hiddenControlsParams;

export const SwapCellsTable = () => <SwapCellsTableExample />;
SwapCellsTable.storyName = 'Таблица с обменом значений между ячейками';
SwapCellsTable.parameters = hiddenControlsParams;

export const CrossTableCellTransfer = () => <CrossTableCellTransferExample />;
CrossTableCellTransfer.storyName = 'Назначение кода дефекта партии';
CrossTableCellTransfer.parameters = {
  ...hiddenControlsParams,
  docs: {
    source: {
      language: 'tsx',
      code: transferSource
        .replace("'@components/index'", "'@nlmk/ds-2.0'")
        .replace("import { defectCodes, initialJournal } from './constants';", () =>
          transferData.replace(/^export /gm, '').trim()
        )
    }
  }
};
