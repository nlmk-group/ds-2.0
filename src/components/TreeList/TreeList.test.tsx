import React from 'react';

import { mockMatchMedia } from '@components/declaration/mocks/matchMediaMock';
import { act, cleanup, createEvent, fireEvent, render, within } from '@testing-library/react';

import { TNodeItem } from './types';

import { MOCK_TREE_DATA } from './mock/constants';
import { addNodeAtKey, findAndRemoveNode, updateParentKeys } from './subcomponents/TreeListV1/utils';
import TreeList from './TreeList';

const getTreeItem = (container: HTMLElement, name: string | RegExp) => {
  const treeItems = within(container).getAllByRole('treeitem', { name });
  expect(treeItems).toHaveLength(1);
  return treeItems[0] as HTMLElement;
};

const getNodeContent = (treeItem: HTMLElement) => {
  const nodeContent = treeItem.querySelector('.node-content');
  expect(nodeContent).toBeInTheDocument();
  return nodeContent as HTMLElement;
};

const getNodeCheckbox = (treeItem: HTMLElement) => within(treeItem).getByRole('checkbox');

const getTreeNodeContentWrapper = (treeItem: HTMLElement) => {
  const contentWrapper = treeItem.querySelector('.rc-tree-node-content-wrapper');
  expect(contentWrapper).toBeInTheDocument();
  return contentWrapper as HTMLElement;
};

const getTreeSwitcher = (treeItem: HTMLElement) => {
  const switcher = treeItem.querySelector('.rc-tree-switcher:not(.rc-tree-switcher-noop)');
  expect(switcher).toBeInTheDocument();
  return switcher as HTMLElement;
};

describe('src/components/TreeList', () => {
  let originalMatchMediaDescriptor: PropertyDescriptor | undefined;

  beforeEach(() => {
    originalMatchMediaDescriptor = Object.getOwnPropertyDescriptor(window, 'matchMedia');
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
    if (originalMatchMediaDescriptor) {
      Object.defineProperty(window, 'matchMedia', originalMatchMediaDescriptor);
    } else {
      Reflect.deleteProperty(window, 'matchMedia');
    }
  });

  test('drill-down navigates multiple levels, shows current heading, and returns to the previous level', () => {
    const viewport = mockMatchMedia(true);
    const deepTree: TNodeItem[] = [
      {
        key: 'root',
        title: 'Production',
        children: [
          {
            key: 'line',
            title: 'Line A',
            children: [{ key: 'machine', title: 'Machine 1', children: [{ key: 'leaf', title: 'Station' }] }]
          }
        ]
      }
    ];
    const { container, getByRole } = render(<TreeList data={deepTree} />);

    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('Production');
    fireEvent.click(getNodeContent(getTreeItem(container, 'Production')));
    expect(getByRole('tree')).toHaveTextContent('Line A');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Production');

    fireEvent.click(getNodeContent(getTreeItem(container, 'Line A')));
    expect(getByRole('tree')).toHaveTextContent('Machine 1');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Line A');

    fireEvent.click(getNodeContent(getTreeItem(container, 'Machine 1')));
    expect(getByRole('tree')).toHaveTextContent('Station');

    fireEvent.click(getByRole('button', { name: 'Назад' }));
    expect(getByRole('tree')).toHaveTextContent('Machine 1');
    fireEvent.click(getByRole('button', { name: 'Назад' }));
    expect(getByRole('tree')).toHaveTextContent('Line A');

    act(() => viewport.setMatches(false));
    expect(getByRole('tree')).toHaveTextContent('Production');
    expect(container.querySelector('.drilldown-header')).not.toBeInTheDocument();
    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('Line A');
  });

  test('enables drill-down at the tablet breakpoint used by TreeList responsive styles', () => {
    const viewport = mockMatchMedia(false);
    const data: TNodeItem[] = [
      {
        key: 'tablet-root',
        title: 'Tablet root',
        children: [{ key: 'tablet-child', title: 'Tablet child' }]
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} />);

    act(() => viewport.setMatches(true));

    expect(container.querySelector('.drilldown-header')).not.toBeInTheDocument();
    fireEvent.click(getNodeContent(getTreeItem(container, 'Tablet root')));

    expect(getByRole('tree')).toHaveTextContent('Tablet child');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Tablet root');
  });

  test('keyboard users can drill down and return with the back button', () => {
    const viewport = mockMatchMedia(true);
    const data: TNodeItem[] = [
      {
        key: 'keyboard-root',
        title: 'Keyboard root',
        children: [
          {
            key: 'keyboard-child',
            title: 'Keyboard child',
            children: [{ key: 'keyboard-leaf', title: 'Keyboard leaf' }]
          }
        ]
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} />);
    act(() => viewport.setMatches(true));

    const treeInput = container.querySelector<HTMLInputElement>('input[aria-label="for screen reader"]');
    expect(treeInput).toBeInTheDocument();
    act(() => treeInput?.focus());
    expect(document.activeElement).toBe(treeInput);
    act(() => {
      fireEvent.keyDown(treeInput as HTMLInputElement, { key: 'Enter', which: 13 });
    });
    expect(getByRole('tree')).toHaveTextContent('Keyboard child');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Keyboard root');
    const childTreeInput = container.querySelector<HTMLInputElement>('input[aria-label="for screen reader"]');
    expect(document.activeElement).toBe(childTreeInput);

    act(() => {
      fireEvent.keyDown(childTreeInput as HTMLInputElement, { key: 'ArrowDown', which: 40 });
      fireEvent.keyDown(childTreeInput as HTMLInputElement, { key: ' ', code: 'Space', which: 32 });
    });
    expect(getByRole('tree')).toHaveTextContent('Keyboard leaf');

    const backButton = getByRole('button', { name: 'Назад' });
    act(() => backButton.focus());
    fireEvent.keyDown(backButton, { key: 'Enter' });
    expect(getByRole('tree')).toHaveTextContent('Keyboard child');
    expect(document.activeElement).toBe(backButton);
  });

  test('back button has a stable accessible name when the parent title is a React element or function', () => {
    const viewport = mockMatchMedia(true);
    const data: TNodeItem[] = [
      {
        key: 'accessible-root',
        title: () => <span>Accessible root</span>,
        children: [{ key: 'accessible-child', title: <span>Accessible child</span> }]
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} />);
    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Accessible root')));

    expect(getByRole('button', { name: 'Назад' })).toBeInTheDocument();
  });

  test('returns from an active node when its children become an empty array', () => {
    const viewport = mockMatchMedia(true);
    const initialData: TNodeItem[] = [
      {
        key: 'root-empty-children',
        title: 'Root',
        children: [{ key: 'active-empty', title: 'Active', children: [{ key: 'leaf-empty', title: 'Leaf' }] }]
      }
    ];
    const updatedData: TNodeItem[] = [
      {
        key: 'root-empty-children',
        title: 'Root updated',
        children: [{ key: 'active-empty', title: 'Active updated', children: [] }]
      }
    ];
    const { container, getByRole, rerender } = render(<TreeList data={initialData} />);
    act(() => viewport.setMatches(true));

    fireEvent.click(getNodeContent(getTreeItem(container, 'Root')));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Active')));
    expect(getByRole('tree')).toHaveTextContent('Leaf');

    rerender(<TreeList data={updatedData} />);

    expect(getByRole('tree')).toHaveTextContent('Active updated');
    expect(getByRole('tree')).not.toHaveTextContent('Leaf');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Root updated');
  });

  test('returns to the nearest navigable ancestor when the active node loses all children', () => {
    const viewport = mockMatchMedia(true);
    const initialData: TNodeItem[] = [
      {
        key: 'outer',
        title: 'Outer',
        children: [
          {
            key: 'middle',
            title: 'Middle',
            children: [{ key: 'inner', title: 'Inner', children: [{ key: 'last-leaf', title: 'Last leaf' }] }]
          },
          { key: 'outer-sibling', title: 'Outer sibling' }
        ]
      }
    ];
    const updatedData: TNodeItem[] = [
      {
        key: 'outer',
        title: 'Outer updated',
        children: [
          {
            key: 'middle',
            title: 'Middle updated',
            children: [{ key: 'inner', title: 'Inner updated', children: [] }]
          },
          { key: 'outer-sibling', title: 'Outer sibling' }
        ]
      }
    ];
    const { container, getByRole, rerender } = render(<TreeList data={initialData} />);
    act(() => viewport.setMatches(true));

    fireEvent.click(getNodeContent(getTreeItem(container, 'Outer')));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Middle')));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Inner')));
    expect(getByRole('tree')).toHaveTextContent('Last leaf');

    rerender(<TreeList data={updatedData} />);

    expect(getByRole('tree')).toHaveTextContent('Inner updated');
    expect(getByRole('tree')).not.toHaveTextContent('Last leaf');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Middle updated');
  });

  test('back button accessible name stays stable for a React element or title renderer', () => {
    const viewport = mockMatchMedia(true);
    const data: TNodeItem[] = [
      { key: 'element-title', title: <span>Element title</span>, children: [{ key: 'element-child', title: 'Child' }] },
      {
        key: 'function-title',
        title: () => <span>Function title</span>,
        children: [{ key: 'function-child', title: 'Function child' }]
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} />);
    act(() => viewport.setMatches(true));

    fireEvent.click(getNodeContent(getTreeItem(container, 'Element title')));
    expect(getByRole('button', { name: 'Назад' })).toBeInTheDocument();
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Element title');

    fireEvent.click(getByRole('button', { name: 'Назад' }));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Function title')));
    expect(getByRole('button', { name: 'Назад' })).toBeInTheDocument();
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Function title');
  });

  test('opens a row with a custom icon through its text while retaining the icon click', () => {
    const viewport = mockMatchMedia(true);
    const data: TNodeItem[] = [
      {
        key: 'icon-parent',
        title: 'Icon parent',
        icon: <span data-testid="custom-tree-icon">Folder</span>,
        children: [{ key: 'icon-child', title: 'Icon child' }]
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} />);
    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(getTreeItem(container, /Icon parent/)));
    expect(getByRole('tree')).toHaveTextContent('Icon child');
    fireEvent.click(getByRole('button', { name: /Назад/ }));
    expect(getByRole('tree')).toHaveTextContent('Icon parent');
    const iconParent = getTreeItem(container, /Folder Folder Icon parent/);
    fireEvent.click(getNodeContent(iconParent).querySelector('.custom-icon') as HTMLElement);
    expect(getByRole('tree')).toHaveTextContent('Icon child');
  });

  test('drill-down keeps leaf, disabled, checkbox and right-side controls interactions separate', () => {
    const viewport = mockMatchMedia(true);
    const onSelectedNode = jest.fn();
    const data: TNodeItem[] = [
      { key: 'parent', title: 'Parent', children: [{ key: 'leaf', title: 'Leaf' }] },
      {
        key: 'disabled',
        title: 'Disabled',
        disabled: true,
        children: [{ key: 'hidden', title: 'Hidden' }]
      },
      { key: 'checkable', title: 'Checkable', children: [{ key: 'nested', title: 'Nested' }] },
      {
        key: 'action-parent',
        title: 'Action parent',
        children: [{ key: 'action-child', title: 'Action child' }],
        rightSideControls: <button type="button">Row action</button>
      }
    ];
    const { container, getByRole } = render(
      <TreeList data={data} checkableSimple onSelectedNode={onSelectedNode} initialExpandedKeys={['parent']} />
    );

    act(() => viewport.setMatches(true));
    fireEvent.click(getByRole('button', { name: /Row action/ }));
    expect(getByRole('tree')).toHaveTextContent('Action parent');
    fireEvent.click(getNodeContent(getTreeItem(container, /Parent/)));
    expect(getByRole('tree')).toHaveTextContent('Leaf');

    fireEvent.click(getByRole('button', { name: /Назад/ }));
    const disabledRow = getNodeContent(getTreeItem(container, /Disabled/));
    fireEvent.click(disabledRow);
    expect(getByRole('tree')).not.toHaveTextContent('Hidden');

    fireEvent.click(getNodeContent(getTreeItem(container, /Action parent/)));
    expect(getByRole('tree')).toHaveTextContent('Action child');
    fireEvent.click(getByRole('button', { name: /Назад/ }));
    act(() => viewport.setMatches(false));
    const desktopCheckable = getTreeItem(container, /checkbox Checkable/);
    const desktopCheckableSwitcher = desktopCheckable.querySelector('.node-title > .switcher');
    expect(desktopCheckableSwitcher).toBeInTheDocument();
    if (!desktopCheckableSwitcher) throw new Error('Checkable desktop switcher was not found');
    fireEvent.click(desktopCheckableSwitcher);
    act(() => viewport.setMatches(true));
    const adaptiveCheckable = getTreeItem(container, /checkbox Checkable/);
    fireEvent.click(getNodeContent(adaptiveCheckable));
    expect(getByRole('tree')).toHaveTextContent('Nested');
    fireEvent.click(getByRole('button', { name: /Назад/ }));
    act(() => viewport.setMatches(false));
    const checkbox = getNodeCheckbox(getTreeItem(container, /checkbox Checkable$/));
    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(onSelectedNode).toHaveBeenCalled();
    expect(checkbox).toBeChecked();
    expect(getByRole('tree')).toHaveTextContent('Checkable');

    expect(getNodeCheckbox(getTreeItem(container, /checkbox Checkable$/))).toBeChecked();
  });

  test('checkbox selection remains checked across drill-down, back navigation, and viewport changes', () => {
    const viewport = mockMatchMedia(true);
    const onSelectedNode = jest.fn();
    const data: TNodeItem[] = [
      {
        key: 'area',
        title: 'Area',
        children: [
          { key: 'selected-leaf', title: 'Selected leaf' },
          { key: 'next-level', title: 'Next level', children: [{ key: 'nested-leaf', title: 'Nested leaf' }] }
        ]
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} checkableSimple onSelectedNode={onSelectedNode} />);

    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(getTreeItem(container, /Area$/)));
    expect(getNodeCheckbox(getTreeItem(container, /checkbox Selected leaf$/))).not.toBeChecked();
    const selectedCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Selected leaf$/));
    expect(selectedCheckbox).not.toBeChecked();
    fireEvent.click(selectedCheckbox);
    expect(selectedCheckbox).toBeChecked();
    expect(onSelectedNode).toHaveBeenLastCalledWith({
      currentKey: 'selected-leaf',
      allSelectedKeys: ['selected-leaf'],
      isChecked: true
    });

    fireEvent.click(getNodeContent(getTreeItem(container, /Next level$/)));
    expect(getByRole('tree')).toHaveTextContent('Nested leaf');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Next level');
    fireEvent.click(getByRole('button', { name: 'Назад' }));
    const restoredCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Selected leaf$/));
    expect(restoredCheckbox).toBeChecked();

    act(() => viewport.setMatches(false));
    expect(getByRole('tree')).toHaveTextContent('Area');
    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('Selected leaf');
    expect(getNodeCheckbox(getTreeItem(container, /checkbox Selected leaf$/))).toBeChecked();
  });

  test('interactive controls inside a row remain active without triggering row drill-down', () => {
    mockMatchMedia(false);
    const onSelectedNode = jest.fn();
    const rightAction = jest.fn();
    const linkAction = jest.fn((event: React.MouseEvent<HTMLAnchorElement>) => event.preventDefault());
    const parentRowAction = jest.fn();
    const data: TNodeItem[] = [
      {
        key: 'parent',
        title: (
          <button type="button" onClick={parentRowAction}>
            Parent
          </button>
        ),
        children: [{ key: 'child', title: 'Child' }],
        rightSideControls: (
          <>
            <button type="button" onClick={rightAction}>
              Action
            </button>
            <a href="/details" onClick={linkAction}>
              Details
            </a>
          </>
        )
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} checkableSimple onSelectedNode={onSelectedNode} />);
    const checkbox = getNodeCheckbox(getTreeItem(container, /checkbox Parent Action Details$/));

    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(onSelectedNode).toHaveBeenCalledTimes(1);
    expect(parentRowAction).not.toHaveBeenCalled();
    const parentTreeItem = getTreeItem(container, /checkbox Parent Action Details$/);
    const parentSwitcher = parentTreeItem.querySelector('.node-title > .switcher');
    expect(parentSwitcher).toBeInTheDocument();
    if (!parentSwitcher) throw new Error('Parent switcher was not found');
    fireEvent.click(parentSwitcher);
    expect(getByRole('tree')).toHaveTextContent('Child');
    expect(getByRole('tree')).toHaveTextContent('Parent');

    fireEvent.click(getByRole('button', { name: 'Action' }));
    expect(rightAction).toHaveBeenCalledTimes(1);
    expect(parentRowAction).not.toHaveBeenCalled();
    expect(getByRole('tree')).toHaveTextContent('Child');

    fireEvent.click(getByRole('link', { name: 'Details' }));
    expect(linkAction).toHaveBeenCalledTimes(1);
    expect(getByRole('tree')).toHaveTextContent('Child');
  });

  test('keeps checked keys for existing nodes and removes keys for deleted nodes on data updates', () => {
    const viewport = mockMatchMedia(true);
    const onSelectedNode = jest.fn();
    const data: TNodeItem[] = [
      {
        key: 'root',
        title: 'Root',
        children: [
          { key: 'keep-selected', title: 'Keep selected' },
          { key: 'remove-selected', title: 'Remove selected' }
        ]
      }
    ];
    const { container, rerender } = render(<TreeList data={data} checkableSimple onSelectedNode={onSelectedNode} />);
    fireEvent.click(getNodeContent(getTreeItem(container, /checkbox Root/)));
    const initiallyUnselectedCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Keep selected$/));
    expect(initiallyUnselectedCheckbox).not.toBeChecked();

    const keepCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Keep selected$/));
    const removeCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Remove selected$/));
    fireEvent.click(keepCheckbox);
    fireEvent.click(removeCheckbox);
    expect(keepCheckbox).toBeChecked();
    expect(removeCheckbox).toBeChecked();
    expect(onSelectedNode).toHaveBeenLastCalledWith({
      currentKey: 'remove-selected',
      allSelectedKeys: ['keep-selected', 'remove-selected'],
      isChecked: true
    });

    const updatedData: TNodeItem[] = [
      { key: 'root', title: 'Updated root', children: [{ key: 'keep-selected', title: 'Still selected' }] }
    ];
    act(() => viewport.setMatches(false));
    rerender(<TreeList data={updatedData} checkableSimple onSelectedNode={onSelectedNode} />);

    act(() => viewport.setMatches(true));
    expect(getNodeCheckbox(getTreeItem(container, /checkbox Still selected$/))).toBeChecked();
    expect(within(container).queryByRole('treeitem', { name: /Remove selected/ })).not.toBeInTheDocument();

    const replacementData: TNodeItem[] = [
      { key: 'root', title: 'Updated root', children: [{ key: 'remove-selected', title: 'Reintroduced' }] }
    ];
    rerender(<TreeList data={replacementData} checkableSimple onSelectedNode={onSelectedNode} />);
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Updated root');
    expect(getNodeCheckbox(getTreeItem(container, /checkbox Reintroduced$/))).not.toBeChecked();
    fireEvent.click(getNodeCheckbox(getTreeItem(container, /checkbox Reintroduced$/)));
    expect(onSelectedNode).toHaveBeenLastCalledWith({
      currentKey: 'remove-selected',
      allSelectedKeys: ['remove-selected'],
      isChecked: true
    });
    act(() => viewport.setMatches(false));
    rerender(<TreeList data={replacementData} checkableSimple onSelectedNode={onSelectedNode} />);
  });

  test('removes deleted checked keys from state before the same key is added back', () => {
    const viewport = mockMatchMedia(true);
    const data: TNodeItem[] = [{ key: 'root', title: 'Root', children: [{ key: 'selected', title: 'Selected' }] }];
    const { container, rerender, getByRole } = render(<TreeList data={data} checkableSimple />);
    act(() => viewport.setMatches(true));

    fireEvent.click(getNodeContent(getTreeItem(container, /checkbox Root/)));
    const selectedCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Selected$/));
    fireEvent.click(selectedCheckbox);
    expect(selectedCheckbox).toBeChecked();

    const removedData: TNodeItem[] = [{ key: 'root', title: 'Root updated' }];
    rerender(<TreeList data={removedData} checkableSimple />);

    expect(getByRole('tree')).toHaveTextContent('Root updated');
    rerender(
      <TreeList
        data={[
          {
            key: 'root',
            title: 'Root updated',
            children: [{ key: 'selected', title: 'Selected again' }]
          }
        ]}
        checkableSimple
      />
    );
    fireEvent.click(getNodeContent(getTreeItem(container, /checkbox Root updated/)));
    const restoredCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Selected again$/));
    expect(restoredCheckbox).not.toBeChecked();
  });

  test('clicking interactive descendants in a row does not drill down, while row text does', () => {
    mockMatchMedia(true);
    const rowAction = jest.fn();
    const customAction = jest.fn();
    const data: TNodeItem[] = [
      {
        key: 'interactive-parent',
        title: <span>Parent label</span>,
        children: [{ key: 'interactive-child', title: 'Child item' }],
        rightSideControls: (
          <button type="button" onClick={rowAction}>
            Row action
          </button>
        )
      }
    ];
    const { container, getByRole } = render(<TreeList data={data} />);

    fireEvent.click(getByRole('button', { name: 'Row action' }));
    expect(rowAction).toHaveBeenCalledTimes(1);
    expect(getByRole('tree')).not.toHaveTextContent('Child item');

    const titleButton = document.createElement('button');
    titleButton.type = 'button';
    titleButton.textContent = 'Injected title action';
    titleButton.addEventListener('click', customAction);
    const titleRow = getTreeItem(container, /Parent label Row action/);
    const titleContent = getNodeContent(titleRow);
    titleContent.querySelector('.node-title > span:last-child')?.append(titleButton);
    fireEvent.click(titleButton);
    expect(customAction).toHaveBeenCalledTimes(1);
    expect(getByRole('tree')).not.toHaveTextContent('Child item');

    fireEvent.click(titleContent.querySelector('.node-title > span:last-child') as HTMLElement);
    expect(getByRole('tree')).toHaveTextContent('Child item');
  });

  test('an input inside right-side controls remains interactive without drilling down', () => {
    mockMatchMedia(true);
    const onInputClick = jest.fn();
    const data: TNodeItem[] = [
      {
        key: 'input-parent',
        title: 'Input parent',
        children: [{ key: 'input-child', title: 'Input child' }],
        rightSideControls: <input aria-label="Search within row" onClick={onInputClick} />
      }
    ];
    const { getByRole } = render(<TreeList data={data} />);

    fireEvent.click(getByRole('textbox', { name: 'Search within row' }));

    expect(onInputClick).toHaveBeenCalledTimes(1);
    expect(getByRole('tree')).not.toHaveTextContent('Input child');
  });

  test('desktop keeps expand/collapse and native drag callbacks through viewport changes', () => {
    const viewport = mockMatchMedia(false);
    const onDataAfterDrag = jest.fn();
    const onDragStart = jest.fn();
    const data: TNodeItem[] = [
      { key: 'parent', title: 'Parent', children: [{ key: 'child', title: 'Child' }] },
      { key: 'other', title: 'Other' }
    ];
    const { container, getByRole } = render(
      <TreeList
        data={data}
        draggable
        initialExpandedKeys={['parent']}
        onDragStart={onDragStart}
        onDataAfterDrag={onDataAfterDrag}
      />
    );

    expect(getByRole('tree')).toHaveTextContent('Child');
    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('Parent');
    const adaptiveParent = getTreeItem(container, /Parent$/);
    act(() => viewport.setMatches(false));
    const expandedParent = getTreeItem(container, /Parent$/);
    const expandedParentSwitcher = expandedParent.querySelector('.node-title > .switcher');
    expect(expandedParentSwitcher).toBeInTheDocument();
    if (!expandedParentSwitcher) throw new Error('Parent switcher was not found after returning to desktop');
    fireEvent.click(expandedParentSwitcher);
    expect(getTreeItem(container, /▶ Parent$/)).toHaveAttribute('aria-expanded', 'false');
    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(adaptiveParent));
    expect(getByRole('tree')).toHaveTextContent('Child');
    act(() => viewport.setMatches(false));
    expect(getByRole('tree')).not.toHaveTextContent('Child');
    const parentTreeItem = getTreeItem(container, /▶ Parent$/);
    expect(parentTreeItem).toHaveAttribute('aria-expanded', 'false');
    expect(parentTreeItem).toHaveAttribute('aria-expanded', 'false');
    const parentTreeItemSwitcher = parentTreeItem.querySelector('.node-title > .switcher');
    expect(parentTreeItemSwitcher).toBeInTheDocument();
    if (!parentTreeItemSwitcher) throw new Error('Parent switcher was not found before expanding');
    fireEvent.click(parentTreeItemSwitcher);
    expect(getTreeItem(container, /▶ Parent$/)).toHaveAttribute('aria-expanded', 'true');
    expect(getByRole('tree')).toHaveTextContent('Child');
    const parent = getTreeNodeContentWrapper(getTreeItem(container, /▶ Parent$/));
    const other = getTreeNodeContentWrapper(getTreeItem(container, 'Other'));
    fireEvent.dragStart(parent);
    expect(onDragStart).toHaveBeenCalled();
    fireEvent.dragEnter(other);
    fireEvent.dragOver(other);
    fireEvent.drop(other);
    expect(onDataAfterDrag).toHaveBeenCalled();
  });

  test('uses parent-updated data after a local desktop drag-and-drop', () => {
    mockMatchMedia(false);
    const initialData: TNodeItem[] = [
      { key: 'dragged', title: 'Dragged' },
      { key: 'target', title: 'Target' }
    ];
    const updatedData: TNodeItem[] = [
      { key: 'parent', title: 'Parent from props', children: [{ key: 'child', title: 'Child from props' }] }
    ];
    const { container, getByRole, rerender } = render(<TreeList data={initialData} draggable />);
    const draggedNode = getTreeNodeContentWrapper(getTreeItem(container, 'Dragged'));
    const targetNode = getTreeNodeContentWrapper(getTreeItem(container, 'Target'));

    fireEvent.dragStart(draggedNode);
    fireEvent.dragEnter(targetNode);
    fireEvent.dragOver(targetNode);
    fireEvent.drop(targetNode);
    expect(getByRole('tree')).toHaveTextContent('Target');

    rerender(<TreeList data={updatedData} draggable initialExpandedKeys={['parent']} />);
    const updatedParent = getTreeItem(container, /Parent from props/);
    const updatedParentSwitcher = updatedParent.querySelector('.node-title > .switcher');
    expect(updatedParentSwitcher).toBeInTheDocument();
    if (!updatedParentSwitcher) throw new Error('Updated parent switcher was not found');
    fireEvent.click(updatedParentSwitcher);
    expect(getByRole('tree')).toHaveTextContent('Parent from props');
    expect(getByRole('tree')).toHaveTextContent('Child from props');

    expect(getByRole('tree')).not.toHaveTextContent('Dragged');
  });

  test('preserves consecutive drag-and-drop changes when the parent does not update data', () => {
    mockMatchMedia(false);
    const data: TNodeItem[] = [
      { key: 'first', title: 'First node' },
      { key: 'second', title: 'Second node' },
      { key: 'first-target', title: 'First target' },
      { key: 'second-target', title: 'Second target' }
    ];
    const originalData = JSON.parse(JSON.stringify(data)) as TNodeItem[];
    const onDataAfterDrag = jest.fn();
    const { container } = render(<TreeList data={data} draggable onDataAfterDrag={onDataAfterDrag} />);

    const firstNode = getTreeNodeContentWrapper(getTreeItem(container, 'First node'));
    const firstTarget = getTreeNodeContentWrapper(getTreeItem(container, 'First target'));
    fireEvent.dragStart(firstNode);
    fireEvent.dragEnter(firstTarget);
    fireEvent.dragOver(firstTarget);
    fireEvent.drop(firstTarget);

    expect(onDataAfterDrag).toHaveBeenCalledTimes(1);

    expect(onDataAfterDrag.mock.calls[0][0]).toEqual([
      { key: 'second', title: 'Second node' },
      { key: 'first-target', title: 'First target', children: [{ key: 'first', title: 'First node' }] },
      { key: 'second-target', title: 'Second target' }
    ]);
    expect(data).toEqual(originalData);

    const secondNode = getTreeNodeContentWrapper(getTreeItem(container, 'Second node'));
    const secondTarget = getTreeNodeContentWrapper(getTreeItem(container, 'Second target'));
    fireEvent.dragStart(secondNode);
    fireEvent.dragEnter(secondTarget);
    fireEvent.dragOver(secondTarget);
    fireEvent.drop(secondTarget);

    expect(onDataAfterDrag).toHaveBeenCalledTimes(2);
    expect(onDataAfterDrag.mock.calls[1][0]).toEqual([
      { key: 'first-target', title: 'First target', children: [{ key: 'first', title: 'First node' }] },
      { key: 'second-target', title: 'Second target', children: [{ key: 'second', title: 'Second node' }] }
    ]);
    expect(data).toEqual(originalData);
  });

  test('renders long node titles without truncating their text in adaptive mode', () => {
    mockMatchMedia(true);
    const longTitle = 'Long production unit '.repeat(20);
    const { container } = render(<TreeList data={[{ key: 'long', title: longTitle }]} />);

    const normalizedTitle = longTitle.trim().replace(/\s+/g, ' ');
    const longTitleNode = getTreeItem(container, normalizedTitle);
    expect(longTitleNode).toHaveTextContent(normalizedTitle);
    expect(longTitleNode.querySelector('.rc-tree-title')).toBeInTheDocument();
  });

  test('custom title renderers are preserved in the current-level heading', () => {
    mockMatchMedia(true);
    const data: TNodeItem[] = [
      {
        key: 'rendered-parent',
        title: () => <span>Rendered parent label</span>,
        children: [{ key: 'rendered-child', title: 'Rendered child' }]
      }
    ];
    const { container } = render(<TreeList data={data} />);

    const renderedParent = getTreeItem(container, 'Rendered parent label');
    expect(renderedParent).toHaveTextContent('Rendered parent label');
    expect(renderedParent.querySelector('.node-content')).toBeInTheDocument();
    expect(renderedParent.querySelector('.node-title')).toBeInTheDocument();

    fireEvent.click(getNodeContent(renderedParent));
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Rendered parent label');
    const renderedChild = getTreeItem(container, 'Rendered child');
    expect(renderedChild).toHaveTextContent('Rendered child');
    expect(renderedChild.querySelector('.node-content')).toBeInTheDocument();

    fireEvent.click(within(container).getByRole('button', { name: /Назад/ }));
    expect(getTreeItem(container, 'Rendered parent label')).toHaveTextContent('Rendered parent label');
  });

  test('returns to the nearest existing level when the active branch is removed from data', () => {
    mockMatchMedia(true);
    const initialData: TNodeItem[] = [
      {
        key: 'root',
        title: 'Root',
        children: [{ key: 'branch', title: 'Branch', children: [{ key: 'leaf', title: 'Leaf' }] }]
      }
    ];
    const replacementData: TNodeItem[] = [
      { key: 'root', title: 'Updated root', children: [{ key: 'other', title: 'Other child' }] }
    ];
    const { container, getByRole, rerender } = render(<TreeList data={initialData} />);

    fireEvent.click(getNodeContent(getTreeItem(container, /Root/)));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Branch')));
    expect(getByRole('tree')).toHaveTextContent('Leaf');

    rerender(<TreeList data={replacementData} />);
    expect(getByRole('tree')).toHaveTextContent('Other child');
    expect(getByRole('tree')).not.toHaveTextContent('Leaf');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Updated root');
  });

  test('reconciles an active path synchronously when updated data removes its current node', () => {
    const viewport = mockMatchMedia(true);
    const initialData: TNodeItem[] = [
      {
        key: 'root',
        title: 'Root',
        children: [{ key: 'branch', title: 'Branch', children: [{ key: 'leaf', title: 'Leaf' }] }]
      }
    ];
    const updatedData: TNodeItem[] = [
      { key: 'root', title: 'Root updated', children: [{ key: 'other', title: 'Other child' }] }
    ];
    const { container, getByRole, rerender } = render(<TreeList data={initialData} />);

    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Root')));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Branch')));
    rerender(<TreeList data={updatedData} />);

    expect(getByRole('tree')).toHaveTextContent('Other child');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Root updated');
  });

  test('returns to the nearest level when multiple active ancestors become empty', () => {
    const viewport = mockMatchMedia(true);
    const onSelectedNode = jest.fn();
    const initialData: TNodeItem[] = [
      {
        key: 'empty-root',
        title: 'Empty root',
        children: [
          {
            key: 'empty-branch',
            title: 'Empty branch',
            children: [
              {
                key: 'empty-leaf-parent',
                title: 'Leaf parent',
                children: [{ key: 'selected-leaf', title: 'Selected leaf' }]
              }
            ]
          },
          { key: 'available-sibling', title: 'Available sibling' }
        ]
      }
    ];
    const updatedData: TNodeItem[] = [
      {
        key: 'empty-root',
        title: 'Empty root updated',
        children: [
          { key: 'empty-branch', title: 'Empty branch updated', children: [] },
          { key: 'available-sibling', title: 'Available sibling' }
        ]
      }
    ];
    const { container, getByRole, rerender } = render(
      <TreeList data={initialData} checkableSimple onSelectedNode={onSelectedNode} />
    );
    act(() => viewport.setMatches(true));

    fireEvent.click(getNodeContent(getTreeItem(container, /checkbox Empty root/)));
    fireEvent.click(getNodeContent(getTreeItem(container, /checkbox Empty branch/)));
    fireEvent.click(getNodeContent(getTreeItem(container, /checkbox Leaf parent/)));
    const selectedLeafCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Selected leaf$/));
    fireEvent.click(selectedLeafCheckbox);
    expect(selectedLeafCheckbox).toBeChecked();

    rerender(<TreeList data={updatedData} checkableSimple onSelectedNode={onSelectedNode} />);

    expect(getByRole('tree')).toHaveTextContent('Empty branch updated');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Empty root updated');
    expect(getByRole('button', { name: 'Назад' })).toBeInTheDocument();
    expect(onSelectedNode).toHaveBeenCalledWith({
      currentKey: 'selected-leaf',
      allSelectedKeys: ['selected-leaf'],
      isChecked: true
    });
  });

  test('returns to the root when an active ancestor is removed from data', () => {
    const viewport = mockMatchMedia(true);
    const initialData: TNodeItem[] = [
      {
        key: 'root',
        title: 'Root',
        children: [{ key: 'branch', title: 'Branch', children: [{ key: 'leaf', title: 'Leaf' }] }]
      }
    ];
    const updatedData: TNodeItem[] = [{ key: 'replacement-root', title: 'Replacement root' }];
    const { container, getByRole, rerender } = render(<TreeList data={initialData} />);

    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Root')));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Branch')));
    expect(getByRole('tree')).toHaveTextContent('Leaf');

    rerender(<TreeList data={updatedData} />);
    expect(getByRole('tree')).toHaveTextContent('Replacement root');
    expect(getByRole('tree')).not.toHaveTextContent('Leaf');
    expect(container.querySelector('.drilldown-header')).not.toBeInTheDocument();
  });

  test('preserves a valid drill-down path across desktop and revalidates it after data updates', () => {
    const viewport = mockMatchMedia(false);
    const initialData: TNodeItem[] = [
      {
        key: 'root',
        title: 'Root',
        children: [{ key: 'branch', title: 'Branch', children: [{ key: 'leaf', title: 'Leaf' }] }]
      }
    ];
    const replacementData: TNodeItem[] = [
      { key: 'new-root', title: 'New root', children: [{ key: 'other', title: 'Other child' }] }
    ];
    const { container, getByRole, rerender } = render(<TreeList data={initialData} />);

    fireEvent.click(getTreeSwitcher(getTreeItem(container, /Root/)));
    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Root')));
    fireEvent.click(getNodeContent(getTreeItem(container, 'Branch')));
    expect(getByRole('tree')).toHaveTextContent('Leaf');

    const samePathUpdatedData: TNodeItem[] = [
      {
        key: 'root',
        title: 'Root after update',
        children: [
          {
            key: 'branch',
            title: 'Branch after update',
            children: [{ key: 'leaf', title: 'Leaf after update' }]
          }
        ]
      }
    ];
    rerender(<TreeList data={samePathUpdatedData} />);
    expect(getByRole('tree')).toHaveTextContent('Leaf after update');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Branch after update');

    act(() => viewport.setMatches(false));
    expect(getByRole('tree')).toHaveTextContent('Root after update');
    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('Leaf after update');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Branch after update');

    const removalData: TNodeItem[] = [
      { key: 'root', title: 'Root retained', children: [{ key: 'other', title: 'Other child' }] }
    ];
    rerender(<TreeList data={removalData} />);
    expect(getByRole('tree')).toHaveTextContent('Other child');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Root retained');

    const validUpdatedData: TNodeItem[] = [
      {
        key: 'root',
        title: 'Updated root',
        children: [{ key: 'other', title: 'Updated branch', children: [{ key: 'leaf', title: 'Updated leaf' }] }]
      }
    ];
    act(() => viewport.setMatches(false));
    rerender(<TreeList data={validUpdatedData} />);
    expect(getByRole('tree')).toHaveTextContent('Updated root');
    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('Updated branch');
    expect(container.querySelector('.drilldown-heading')).toHaveTextContent('Updated root');

    rerender(<TreeList data={replacementData} />);
    expect(getByRole('tree')).toHaveTextContent('New root');
    expect(getByRole('tree')).not.toHaveTextContent('Updated leaf');
    expect(container.querySelector('.drilldown-header')).not.toBeInTheDocument();
    act(() => viewport.setMatches(false));
    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('New root');
    expect(getByRole('tree')).not.toHaveTextContent('Other child');
  });

  test('reconciles checked keys against replaced data while keeping valid selected nodes checked', () => {
    const viewport = mockMatchMedia(true);
    const data: TNodeItem[] = [{ key: 'root', title: 'Root', children: [{ key: 'selected', title: 'Selected' }] }];
    const { container, rerender, getByRole } = render(<TreeList data={data} checkableSimple />);

    act(() => viewport.setMatches(true));
    fireEvent.click(getNodeContent(getTreeItem(container, /checkbox Root/)));
    expect(getNodeCheckbox(getTreeItem(container, /checkbox Selected$/))).not.toBeChecked();

    const updatedData: TNodeItem[] = [
      { key: 'root', title: 'Root updated', children: [{ key: 'selected', title: 'Selected updated' }] }
    ];
    rerender(<TreeList data={updatedData} checkableSimple />);

    act(() => viewport.setMatches(false));
    expect(getByRole('tree')).toHaveTextContent('Root updated');
    act(() => viewport.setMatches(true));
    expect(getByRole('tree')).toHaveTextContent('Selected updated');
    expect(getNodeCheckbox(getTreeItem(container, /checkbox Selected updated$/))).not.toBeChecked();
  });

  // Тест базового рендера
  test('It should render a tree list', () => {
    mockMatchMedia(false);
    const { container } = render(<TreeList data={MOCK_TREE_DATA} />);
    const treeList = container.getElementsByClassName('custom-rc-tree')[0];
    expect(treeList).toBeInTheDocument();
  });

  // Тест выбора узла с чекбоксом
  test('It should handle node selection with checkbox', () => {
    const onSelectedNode = jest.fn();
    mockMatchMedia(false);
    const { container } = render(<TreeList data={MOCK_TREE_DATA} checkable onSelectedNode={onSelectedNode} />);

    const firstCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Родитель 1/));
    fireEvent.click(firstCheckbox);
    expect(onSelectedNode).toHaveBeenCalled();
  });

  // Тест простых чекбоксов (без каскадного выделения)
  test('It should handle simple checkboxes without cascade selection', () => {
    mockMatchMedia(false);
    const onSelectedNode = jest.fn();
    const { container } = render(<TreeList data={MOCK_TREE_DATA} checkableSimple onSelectedNode={onSelectedNode} />);

    const parentCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Родитель 1/));
    fireEvent.click(parentCheckbox);
    expect(onSelectedNode).toHaveBeenCalledTimes(1);
    expect(parentCheckbox).toBeChecked();

    const parentTreeItem = getTreeItem(container, /checkbox Родитель 1/);
    const parentSwitcher = parentTreeItem.querySelector('.node-title > .switcher');
    expect(parentSwitcher).toBeInTheDocument();
    if (!parentSwitcher) throw new Error('Родитель 1 switcher was not found');
    fireEvent.click(parentSwitcher);
    const childCheckbox = getNodeCheckbox(getTreeItem(container, /checkbox Дочерний 1-1$/));

    // Проверяем, что дочерний чекбокс не выбран автоматически
    expect(childCheckbox).not.toBeChecked();
  });

  // Тест drag-n-drop функциональности
  test('It should handle drag and drop', () => {
    const onDataAfterDrag = jest.fn();
    const viewport = mockMatchMedia(false);
    const { container } = render(
      <TreeList data={MOCK_TREE_DATA} draggable onDataAfterDrag={onDataAfterDrag} initialExpandedKeys={['0-0']} />
    );

    act(() => viewport.setMatches(false));
    const dragNode = getTreeNodeContentWrapper(getTreeItem(container, /Дочерний 1-1$/));
    const dropNode = getTreeItem(container, /Родитель 2$/);
    expect(dragNode).toBeInTheDocument();
    expect(dropNode).toBeInTheDocument();
    fireEvent.dragStart(dragNode);
    fireEvent.dragEnter(dropNode);
    fireEvent.dragOver(dropNode);
    fireEvent.drop(dropNode);
    expect(onDataAfterDrag).toHaveBeenCalled();
  });

  test('drag and drop does not mutate the source tree and preserves the moved tree structure', () => {
    const viewport = mockMatchMedia(false);
    const sourceTreeSnapshot = JSON.parse(JSON.stringify(MOCK_TREE_DATA)) as TNodeItem[];
    const onDataAfterDrag = jest.fn();
    const { container } = render(
      <TreeList data={MOCK_TREE_DATA} draggable onDataAfterDrag={onDataAfterDrag} initialExpandedKeys={['0-0']} />
    );

    act(() => viewport.setMatches(false));
    const sourceNode = getTreeNodeContentWrapper(getTreeItem(container, /Дочерний 1-1$/));
    const targetNode = getTreeNodeContentWrapper(getTreeItem(container, /Родитель 2$/));
    fireEvent.dragStart(sourceNode);
    fireEvent.dragEnter(targetNode);
    fireEvent.dragOver(targetNode);
    fireEvent.drop(targetNode);

    expect(MOCK_TREE_DATA).toEqual(sourceTreeSnapshot);
    expect(onDataAfterDrag).toHaveBeenCalledTimes(1);
    expect(onDataAfterDrag).toHaveBeenCalledWith([
      {
        key: '0-0',
        title: 'Родитель 1',
        children: []
      },
      {
        key: '0-1',
        title: 'Родитель 2',
        children: [
          {
            key: '0-0-0',
            title: 'Дочерний 1-1',
            children: [
              { key: '0-0-0-0', title: 'Лист 1-1-1' },
              { key: '0-0-0-1', title: 'Лист 1-1-2' }
            ]
          },
          { key: '0-1-0', title: 'Дочерний 2-1' }
        ]
      }
    ]);
  });

  // Тест разных размеров строк
  test('It should render with different row heights', () => {
    mockMatchMedia(false);
    const { container: containerXS } = render(<TreeList data={MOCK_TREE_DATA} rowHeight="xs" />);
    const { container: containerS } = render(<TreeList data={MOCK_TREE_DATA} rowHeight="s" />);
    const { container: containerM } = render(<TreeList data={MOCK_TREE_DATA} rowHeight="m" />);

    expect(containerXS.querySelector('[style*="--row-height"]')).toBeInTheDocument();
    expect(containerS.querySelector('[style*="--row-height"]')).toBeInTheDocument();
    expect(containerM.querySelector('[style*="--row-height"]')).toBeInTheDocument();
  });

  // Тест правых контролов
  test('It should render right side controls', () => {
    mockMatchMedia(false);
    const rightSideControls = <div data-testid="controls">Controls</div>;
    const dataWithControls: TNodeItem[] = [
      {
        key: '1',
        title: 'Узел с контролами',
        rightSideControls
      }
    ];

    const { getByTestId } = render(<TreeList data={dataWithControls} />);
    expect(getByTestId('controls')).toBeInTheDocument();
  });

  // Тест обработчиков onDragStart и onDragEnd
  test('It should handle drag start and end callbacks', () => {
    const onDragStart = jest.fn();
    const onDragEnd = jest.fn();
    const viewport = mockMatchMedia(false);
    const { container } = render(
      <TreeList
        data={MOCK_TREE_DATA}
        draggable
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        initialExpandedKeys={['0-0']}
      />
    );

    act(() => viewport.setMatches(false));
    const dragNode = getTreeNodeContentWrapper(getTreeItem(container, /Дочерний 1-1$/));
    const dropNode = getTreeItem(container, /Родитель 2$/);
    const dragTreeItem = getTreeItem(container, /Дочерний 1-1$/);
    expect(dragNode).toBeInTheDocument();
    expect(dropNode).toBeInTheDocument();
    fireEvent.dragStart(dragNode);
    expect(onDragStart).toHaveBeenCalled();
    fireEvent.dragEnd(dragTreeItem);
    expect(onDragEnd).toHaveBeenCalled();
  });

  test('It should render disabled nodes with proper styling and behavior', () => {
    mockMatchMedia(false);
    const onSelectedNode = jest.fn();
    const dataWithDisabled: TNodeItem[] = [
      {
        key: 'disabled-1',
        title: 'Disabled Node',
        disabled: true
      },
      {
        key: 'normal-1',
        title: 'Normal Node'
      }
    ];

    const { container } = render(<TreeList data={dataWithDisabled} checkable onSelectedNode={onSelectedNode} />);

    expect(container.querySelector('.custom-rc-tree')).toBeInTheDocument();

    const disabledCheckbox = getNodeCheckbox(getTreeItem(container, /Disabled Node$/));
    expect(disabledCheckbox).toBeDisabled();

    const disabledElement = getNodeContent(getTreeItem(container, /Disabled Node$/));
    expect(disabledElement).toBeInTheDocument();
  });

  test('It should update disabled state when node data is immutably updated', () => {
    mockMatchMedia(false);

    const node: TNodeItem = {
      key: 'mutable-1',
      title: 'Mutable Node',
      disabled: false
    };

    const { container, rerender } = render(<TreeList data={[node]} checkable />);

    const checkboxBeforeUpdate = getNodeCheckbox(getTreeItem(container, /Mutable Node$/));
    expect(checkboxBeforeUpdate).not.toBeDisabled();

    const updatedNode: TNodeItem = {
      ...node,
      disabled: true
    };

    rerender(<TreeList data={[updatedNode]} checkable />);

    const checkboxAfterUpdate = getNodeCheckbox(getTreeItem(container, /Mutable Node$/));
    expect(checkboxAfterUpdate).toBeDisabled();
  });

  test('It should prevent dragging of nodes with disableDraggable', () => {
    mockMatchMedia(false);
    const onDataAfterDrag = jest.fn();
    const dataWithDisableDrag: TNodeItem[] = [
      {
        key: 'no-drag-1',
        title: 'Cannot Drag',
        disableDraggable: true
      },
      {
        key: 'normal-1',
        title: 'Normal Node'
      }
    ];

    const { container } = render(<TreeList data={dataWithDisableDrag} draggable onDataAfterDrag={onDataAfterDrag} />);

    const noDragNode = getTreeItem(container, /Cannot Drag$/);
    const normalNode = getTreeItem(container, /Normal Node$/);
    expect(noDragNode).toBeInTheDocument();
    expect(normalNode).toBeInTheDocument();
    fireEvent.dragStart(noDragNode);
    fireEvent.dragEnter(normalNode);
    fireEvent.dragOver(normalNode);
    fireEvent.drop(normalNode);
    expect(onDataAfterDrag).not.toHaveBeenCalled();
  });

  test('It should render custom icons', () => {
    mockMatchMedia(false);
    const customIcon = <div data-testid="custom-icon">📁</div>;
    const dataWithIcon: TNodeItem[] = [
      {
        key: 'icon-1',
        title: 'Node with Custom Icon',
        icon: customIcon
      },
      {
        key: 'no-icon-1',
        title: 'Node without Icon',
        children: [
          {
            key: 'child-1',
            title: 'Child Node'
          }
        ]
      }
    ];

    const { getAllByTestId, container } = render(<TreeList data={dataWithIcon} />);

    const customIcons = getAllByTestId('custom-icon');
    expect(customIcons.length).toBeGreaterThan(0);

    const customIconElement = container.querySelector('.custom-icon');
    expect(customIconElement).toBeInTheDocument();
  });

  test('It should make custom icons clickable for nodes with children', () => {
    mockMatchMedia(false);
    const customIcon = <div data-testid="custom-icon-test">📁</div>;
    const dataWithExpandableIcon: TNodeItem[] = [
      {
        key: 'expandable-1',
        title: 'Expandable Node with Custom Icon',
        icon: customIcon,
        children: [
          {
            key: 'child-1',
            title: 'Child Node'
          }
        ]
      }
    ];

    const { container } = render(<TreeList data={dataWithExpandableIcon} />);

    const customIconElements = container.querySelectorAll('.custom-icon');
    expect(customIconElements.length).toBeGreaterThan(0);

    const clickableIcon = container.querySelector('.custom-icon[style*="pointer"]');
    expect(clickableIcon).toBeInTheDocument();
  });

  test('It should prevent dropping on disabled nodes', () => {
    mockMatchMedia(false);
    const onDataAfterDrag = jest.fn();
    const dataWithDisabledDrop: TNodeItem[] = [
      {
        key: 'source-1',
        title: 'Source Node'
      },
      {
        key: 'disabled-target-1',
        title: 'Disabled Target',
        disabled: true,
        children: []
      }
    ];

    const { container } = render(<TreeList data={dataWithDisabledDrop} draggable onDataAfterDrag={onDataAfterDrag} />);

    const sourceNode = getTreeItem(container, 'Source Node');
    const disabledTarget = getTreeItem(container, 'Disabled Target');
    expect(sourceNode).toBeInTheDocument();
    expect(disabledTarget).toBeInTheDocument();
    fireEvent.dragStart(sourceNode);
    fireEvent.dragEnter(disabledTarget);
    fireEvent.dragOver(disabledTarget);
    fireEvent.drop(disabledTarget);
    expect(onDataAfterDrag).not.toHaveBeenCalled();
  });

  test('It should handle combination of disabled and disableDraggable properly', () => {
    mockMatchMedia(false);
    const onSelectedNode = jest.fn();
    const onDataAfterDrag = jest.fn();
    const mixedData: TNodeItem[] = [
      {
        key: 'mixed-1',
        title: 'Disabled and No Drag',
        disabled: true,
        disableDraggable: true
      },
      {
        key: 'normal-1',
        title: 'Normal Node'
      }
    ];

    const { container } = render(
      <TreeList
        data={mixedData}
        checkable
        draggable
        onSelectedNode={onSelectedNode}
        onDataAfterDrag={onDataAfterDrag}
      />
    );

    expect(container.querySelector('.custom-rc-tree')).toBeInTheDocument();

    const disabledElement = getNodeContent(getTreeItem(container, /Disabled and No Drag$/));
    expect(disabledElement).toBeInTheDocument();

    const disabledCheckbox = getNodeCheckbox(getTreeItem(container, /Disabled and No Drag$/));
    expect(disabledCheckbox).toBeDisabled();

    const disabledNode = getTreeItem(container, /Disabled and No Drag$/);
    const normalNode = getTreeItem(container, /Normal Node$/);
    expect(disabledNode).toBeInTheDocument();
    expect(normalNode).toBeInTheDocument();
    fireEvent.dragStart(disabledNode);
    fireEvent.dragEnter(normalNode);
    fireEvent.dragOver(normalNode);
    fireEvent.drop(normalNode);
    expect(onDataAfterDrag).not.toHaveBeenCalled();
  });

  it('It should call onDrop callback with detailed drag information', () => {
    const viewport = mockMatchMedia(false);
    const onDrop = jest.fn();
    const onDataAfterDrag = jest.fn();

    const { container } = render(
      <TreeList data={MOCK_TREE_DATA} draggable onDrop={onDrop} onDataAfterDrag={onDataAfterDrag} />
    );
    act(() => viewport.setMatches(false));
    const rootOne = getTreeItem(container, /Родитель 1/);
    const rootTwo = getTreeItem(container, /Родитель 2/);
    const rootOneSwitcher = rootOne.querySelector('.node-title > .switcher');
    expect(rootOneSwitcher).toBeInTheDocument();
    if (!rootOneSwitcher) throw new Error('Родитель 1 switcher was not found');
    fireEvent.click(rootOneSwitcher);
    expect(rootOne).toHaveAttribute('aria-expanded', 'true');
    const sourceNode = getTreeNodeContentWrapper(getTreeItem(container, /Дочерний 1-1/));
    const targetNode = getTreeNodeContentWrapper(rootTwo);
    expect(sourceNode).toBeInTheDocument();
    expect(targetNode).toBeInTheDocument();
    fireEvent.dragStart(sourceNode);
    fireEvent.dragEnter(targetNode);
    fireEvent.dragOver(targetNode);
    fireEvent.drop(targetNode);
    expect(onDrop).toHaveBeenCalledTimes(1);

    const dropEventArgs = onDrop.mock.calls[0][0];
    expect(dropEventArgs).toHaveProperty('dragNode');
    expect(dropEventArgs).toHaveProperty('dropPosition');
    expect(dropEventArgs).toHaveProperty('dropToGap');
    expect(dropEventArgs).toHaveProperty('dragNodesKeys');

    expect(onDataAfterDrag).toHaveBeenCalledTimes(1);
  });

  it('It should restrict drag and drop to same level when sameLevelDragOnly is enabled', () => {
    mockMatchMedia(false);
    const sameLevelData = [
      {
        key: '0',
        title: 'Root Node 1',
        children: [
          { key: '0-0', title: 'Child 1-1' },
          { key: '0-1', title: 'Child 1-2' }
        ]
      },
      {
        key: '1',
        title: 'Root Node 2',
        children: [{ key: '1-0', title: 'Child 2-1' }]
      }
    ];

    const onDataAfterDrag = jest.fn();

    const { container } = render(
      <TreeList
        data={sameLevelData}
        draggable
        sameLevelDragOnly
        onDataAfterDrag={onDataAfterDrag}
        initialExpandedKeys={['0']}
      />
    );

    // Попытка перетащить root узел на child узел (должна быть заблокирована)
    const root = getTreeItem(container, /▶ Root Node 1$/);
    expect(root).toHaveAttribute('aria-expanded', 'true');
    const rootNode = getTreeNodeContentWrapper(root);
    const childNode = getTreeNodeContentWrapper(getTreeItem(container, 'Child 1-1'));
    expect(rootNode).toBeInTheDocument();
    expect(childNode).toBeInTheDocument();
    jest.spyOn(childNode, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 40,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
      x: 0,
      y: 0,
      toJSON: () => ({})
    } as DOMRect);

    fireEvent.dragStart(rootNode, { clientX: 10, clientY: 10 });
    fireEvent.dragEnter(childNode, { clientX: 10, clientY: 30 });
    fireEvent.dragOver(childNode, { clientX: 10, clientY: 30 });
    fireEvent.drop(childNode, { clientX: 10, clientY: 30 });

    expect(onDataAfterDrag).not.toHaveBeenCalled();
  });

  it('It should allow drag and drop between nodes of the same level', () => {
    mockMatchMedia(false);
    const sameLevelData = [
      { key: '0', title: 'Root Node 1' },
      { key: '1', title: 'Root Node 2' },
      { key: '2', title: 'Root Node 3' }
    ];

    const onDataAfterDrag = jest.fn();

    const { container } = render(
      <TreeList data={sameLevelData} draggable sameLevelDragOnly onDataAfterDrag={onDataAfterDrag} />
    );

    // Перетаскивание между root узлами одного уровня (должно работать)
    const sourceNode = getTreeNodeContentWrapper(getTreeItem(container, 'Root Node 3'));
    const targetNode = getTreeNodeContentWrapper(getTreeItem(container, 'Root Node 1'));
    expect(sourceNode).toBeInTheDocument();
    expect(targetNode).toBeInTheDocument();
    jest.spyOn(targetNode, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 40,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
      x: 0,
      y: 0,
      toJSON: () => ({})
    } as DOMRect);

    fireEvent.dragStart(sourceNode, { clientX: 10, clientY: 30 });
    const dragEnterEvent = createEvent.dragEnter(targetNode);
    Object.defineProperty(dragEnterEvent, 'clientX', { value: 40 });
    Object.defineProperty(dragEnterEvent, 'clientY', { value: 10 });
    fireEvent(targetNode, dragEnterEvent);

    const dragOverEvent = createEvent.dragOver(targetNode);
    Object.defineProperty(dragOverEvent, 'clientX', { value: 40 });
    Object.defineProperty(dragOverEvent, 'clientY', { value: 10 });
    fireEvent(targetNode, dragOverEvent);

    fireEvent.drop(targetNode, { clientX: 40, clientY: 10 });
    expect(onDataAfterDrag).toHaveBeenCalledTimes(1);
    expect(onDataAfterDrag).toHaveBeenCalledWith([
      { key: '2', title: 'Root Node 3' },
      { key: '0', title: 'Root Node 1' },
      { key: '1', title: 'Root Node 2' }
    ]);
  });

  it('It should prevent creating children when sameLevelDragOnly is enabled (dropPosition = 0)', () => {
    mockMatchMedia(false);

    const hierarchicalData = [
      {
        key: '0',
        title: 'Parent Node',
        children: [
          { key: '0-0', title: 'Child 1' },
          { key: '0-1', title: 'Child 2' }
        ]
      },
      { key: '1', title: 'Standalone Node' }
    ];

    const onDataAfterDrag = jest.fn();

    const { container } = render(
      <TreeList
        data={hierarchicalData}
        draggable
        sameLevelDragOnly
        onDataAfterDrag={onDataAfterDrag}
        initialExpandedKeys={['0']}
      />
    );

    const sourceNode = getTreeNodeContentWrapper(getTreeItem(container, 'Standalone Node'));
    const targetNode = getTreeNodeContentWrapper(getTreeItem(container, /▶ Parent Node$/));

    expect(sourceNode).toBeInTheDocument();
    expect(targetNode).toBeInTheDocument();

    // Задаём геометрию target: высота 40 px, верхняя граница на 0.
    // clientY = 30 помещает курсор в нижнюю половину узла.
    jest.spyOn(targetNode, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 40,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
      x: 0,
      y: 0,
      toJSON: () => ({})
    } as DOMRect);

    fireEvent.dragStart(sourceNode, { clientX: 10, clientY: 10 });
    fireEvent.dragEnter(targetNode, { clientX: 10, clientY: 30 });
    fireEvent.dragOver(targetNode, { clientX: 10, clientY: 30 });
    fireEvent.drop(targetNode, { clientX: 10, clientY: 30 });

    expect(onDataAfterDrag).not.toHaveBeenCalled();
  });

  it('It should allow drag between different hierarchy branches when sameLevelDragOnly is enabled (same level)', () => {
    mockMatchMedia(false);
    const branchedData = [
      {
        key: 'branch-a',
        title: 'Branch A',
        children: [{ key: 'a-1', title: 'A Child 1' } as TNodeItem, { key: 'a-2', title: 'A Child 2' } as TNodeItem]
      } as TNodeItem,
      {
        key: 'branch-b',
        title: 'Branch B',
        children: [{ key: 'b-1', title: 'B Child 1' } as TNodeItem, { key: 'b-2', title: 'B Child 2' } as TNodeItem]
      } as TNodeItem
    ];

    const onDataAfterDrag = jest.fn();

    const { container } = render(
      <TreeList
        data={branchedData}
        draggable
        sameLevelDragOnly
        onDataAfterDrag={onDataAfterDrag}
        initialExpandedKeys={['branch-a', 'branch-b']}
      />
    );

    // Симулируем перетаскивание A Child 1 к B Child 1 (оба на уровне 2)
    // Перемещение между разными ветками ДОЛЖНО работать для элементов одного уровня
    expect(getTreeItem(container, /▶ Branch A$/)).toHaveAttribute('aria-expanded', 'true');
    expect(getTreeItem(container, /▶ Branch B$/)).toHaveAttribute('aria-expanded', 'true');
    const sourceNode = getTreeNodeContentWrapper(getTreeItem(container, /A Child 1/));
    const targetNode = getTreeNodeContentWrapper(getTreeItem(container, /B Child 1/));
    expect(sourceNode).toBeInTheDocument();
    expect(targetNode).toBeInTheDocument();
    jest.spyOn(targetNode, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 40,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
      x: 0,
      y: 0,
      toJSON: () => ({})
    } as DOMRect);
    fireEvent.dragStart(sourceNode, { clientX: 10, clientY: 10 });
    fireEvent.dragEnter(targetNode, { clientX: 10, clientY: 30 });
    fireEvent.dragOver(targetNode, { clientX: 10, clientY: 30 });
    fireEvent.drop(targetNode, { clientX: 10, clientY: 30 });
    expect(onDataAfterDrag).toHaveBeenCalledTimes(1);
  });

  it('It should work correctly without sameLevelDragOnly (backward compatibility)', () => {
    mockMatchMedia(false);
    const testData = [
      {
        key: '0',
        title: 'Root',
        children: [{ key: '0-0', title: 'Child' }]
      },
      { key: '1', title: 'Another Root' }
    ];

    const onDataAfterDrag = jest.fn();

    const { container } = render(
      <TreeList data={testData} draggable onDataAfterDrag={onDataAfterDrag} initialExpandedKeys={['0']} />
    );

    expect(getTreeItem(container, /▶ Root$/)).toHaveAttribute('aria-expanded', 'true');
    const sourceNode = getTreeNodeContentWrapper(getTreeItem(container, /Child/));
    const targetNode = getTreeNodeContentWrapper(getTreeItem(container, 'Another Root'));
    expect(sourceNode).toBeInTheDocument();
    expect(targetNode).toBeInTheDocument();
    fireEvent.dragStart(sourceNode);
    fireEvent.dragEnter(targetNode);
    fireEvent.dragOver(targetNode);
    fireEvent.drop(targetNode);
    expect(onDataAfterDrag).toHaveBeenCalledTimes(1);
  });

  it('It should correctly handle moving element to different positions', () => {
    // Импортируем функции утилит для тестирования
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { findAndRemoveNode, addNodeAtKey } = require('./subcomponents/TreeListV1/utils');

    // Тест перемещения в начало (position = 0)
    let testData = [
      { key: 'child1', title: 'Child 1' },
      { key: 'child2', title: 'Child 2' },
      { key: 'child3', title: 'Child 3' }
    ];

    // Перемещаем child3 ПЕРЕД child1 (relative = -1)
    const dragNode = findAndRemoveNode(testData, 'child3');
    addNodeAtKey(testData, 'child1', dragNode, -1, true);

    expect(testData[0].key).toBe('child3');
    expect(testData[1].key).toBe('child1');
    expect(testData[2].key).toBe('child2');

    // Тест перемещения в конец (position = 2)
    testData = [
      { key: 'child1', title: 'Child 1' },
      { key: 'child2', title: 'Child 2' },
      { key: 'child3', title: 'Child 3' }
    ];

    // Перемещаем child1 ПОСЛЕ child3 (relative = +1)
    const dragNode2 = findAndRemoveNode(testData, 'child1');
    addNodeAtKey(testData, 'child3', dragNode2, 1, true);

    expect(testData[0].key).toBe('child2');
    expect(testData[1].key).toBe('child3');
    expect(testData[2].key).toBe('child1');

    // Тест добавления как дочерний элемент (!toGap)
    const parentTestData: TNodeItem[] = [
      { key: 'parent', title: 'Parent', children: [] },
      { key: 'child1', title: 'Child 1' }
    ];

    const dragNode3 = findAndRemoveNode(parentTestData, 'child1');
    addNodeAtKey(parentTestData, 'parent', dragNode3, 0, false);

    expect(parentTestData[0].children).toHaveLength(1);
    expect(parentTestData[0].children?.[0].key).toBe('child1');
  });

  it('It should correctly handle moving element to first position (position -1)', () => {
    // Тест: ставим child5 в самое начало
    const testData = [
      { key: 'child1', title: 'Child 1' },
      { key: 'child2', title: 'Child 2' },
      { key: 'child3', title: 'Child 3' },
      { key: 'child4', title: 'Child 4' },
      { key: 'child5', title: 'Child 5' }
    ];

    // Удаляем child5
    const dragNode = findAndRemoveNode(testData, 'child5');

    // Вставляем ПЕРЕД child1 (position = -1)
    addNodeAtKey(testData, 'child1', dragNode, -1, true);

    // child5 должен быть первым
    expect(testData[0].key).toBe('child5');
    expect(testData[1].key).toBe('child1');
  });

  it('It should correctly handle indeterminate state for nested hierarchies', () => {
    const nestedData: TNodeItem[] = [
      {
        key: 'root',
        title: 'Root',
        children: [
          {
            key: 'branch1',
            title: 'Branch 1',
            children: [{ key: 'leaf1', title: 'Leaf 1' } as TNodeItem, { key: 'leaf2', title: 'Leaf 2' } as TNodeItem]
          } as TNodeItem,
          {
            key: 'branch2',
            title: 'Branch 2',
            children: [{ key: 'leaf3', title: 'Leaf 3' } as TNodeItem, { key: 'leaf4', title: 'Leaf 4' } as TNodeItem]
          } as TNodeItem
        ]
      } as TNodeItem
    ];

    // Тест 1: Отмечаем leaf1 - root должен получить indeterminate состояние
    let checkedKeys = updateParentKeys('leaf1', [], nestedData, true);

    // leaf1 должен быть отмечен
    expect(checkedKeys).toContain('leaf1');

    // branch1 НЕ должен быть отмечен (не все дети отмечены)
    expect(checkedKeys).not.toContain('branch1');

    // root НЕ должен быть отмечен (не все дети отмечены)
    expect(checkedKeys).not.toContain('root');

    // Но логика должна корректно обрабатывать indeterminate состояние
    // Проверим, что если отметим еще один элемент в branch2, root все еще не будет отмечен
    checkedKeys = updateParentKeys('leaf3', checkedKeys, nestedData, true);

    expect(checkedKeys).toContain('leaf1');
    expect(checkedKeys).toContain('leaf3');
    expect(checkedKeys).not.toContain('root'); // root все еще не полностью отмечен

    // Тест 2: Отмечаем все листья в branch1 - branch1 должен стать отмеченным
    checkedKeys = updateParentKeys('leaf2', checkedKeys, nestedData, true);

    expect(checkedKeys).toContain('leaf1');
    expect(checkedKeys).toContain('leaf2');
    expect(checkedKeys).toContain('branch1'); // Теперь branch1 полностью отмечен
    expect(checkedKeys).not.toContain('root'); // root все еще частично отмечен

    // Тест 3: Отмечаем все листья в branch2 - root должен стать отмеченным
    checkedKeys = updateParentKeys('leaf4', checkedKeys, nestedData, true);

    expect(checkedKeys).toContain('leaf1');
    expect(checkedKeys).toContain('leaf2');
    expect(checkedKeys).toContain('leaf3');
    expect(checkedKeys).toContain('leaf4');
    expect(checkedKeys).toContain('branch1');
    expect(checkedKeys).toContain('branch2');
    expect(checkedKeys).toContain('root'); // Теперь root полностью отмечен
  });
});
