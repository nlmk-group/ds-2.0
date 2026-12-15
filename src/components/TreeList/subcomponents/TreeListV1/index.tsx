import React, { Key, useEffect, useMemo, useRef, useState } from 'react';

import Button from '@components/Button';
import Checkbox from '@components/Checkbox';
import Icon from '@components/Icon';
import { useIsAdaptive } from '@components/Sidebar/hooks';
import Typography from '@components/Typography';
import clsx from 'clsx';
import Tree from 'rc-tree';
import 'rc-tree/assets/index.css';

import styles from './TreeListV1.module.scss';

import { ROW_PX_HEIGHTS, TITLE_VARIANT_BY_ROW_HEIGHT } from '../../constants';
import { ERowHeight, TCheckedKeys, TDragEvent, TDropEvent, TNodeItem, TTreeListProps } from '../../types';
import { addNodeAtKey, findAndRemoveNode, getNodeLevel, updateParentKeys } from './utils';

type TNodeTitleRenderer = (data: { key: Key; title: TNodeTitleRenderer }) => React.ReactNode;

export const TreeListV1 = ({
  data: propsData,
  draggable,
  checkable,
  checkableSimple,
  onSelectedNode,
  onDataAfterDrag,
  onDragStart,
  onDragEnd,
  onDrop,
  sameLevelDragOnly = false,
  rowHeight = ERowHeight.s,
  initialCheckedKeys = [],
  initialExpandedKeys = []
}: TTreeListProps) => {
  const [draggedTreeData, setDraggedTreeData] = useState<{ source: TNodeItem[]; data: TNodeItem[] } | null>(null);
  const treeData = draggedTreeData?.source === propsData ? draggedTreeData.data : propsData;
  const normalizedNodes = useRef(new WeakMap<TNodeItem, { normalized: TNodeItem; title: TNodeItem['title'] }>());
  const titleRenderers = useRef(new WeakMap<TNodeItem, TNodeTitleRenderer>());
  const normalizeNode = (node: TNodeItem): TNodeItem => {
    const originalTitle = node.title;
    const cached = normalizedNodes.current.get(node);
    if (cached && cached.title === originalTitle) return cached.normalized;

    const normalizedNode: TNodeItem = {
      ...node,
      ...(node.children ? { children: node.children.map(normalizeNode) } : {})
    };
    if (typeof originalTitle === 'function') {
      titleRenderers.current.set(normalizedNode, originalTitle as TNodeTitleRenderer);
      normalizedNode.title = '';
    } else {
      titleRenderers.current.delete(normalizedNode);
    }

    normalizedNodes.current.set(node, { normalized: normalizedNode, title: originalTitle });
    return normalizedNode;
  };
  const rcTreeData = useMemo(() => treeData.map(normalizeNode), [treeData]);
  const selectable = false;
  const [checkedKeys, setCheckedKeys] = useState<TCheckedKeys>(initialCheckedKeys);
  const [dragging, setDragging] = useState<string | null>(null);
  const [expandedKeys, setExpandedKeys] = useState<Key[]>(initialExpandedKeys);
  // Планшетный Storybook viewport может быть 768px; используем тот же
  // breakpoint, что и адаптивные стили TreeList (992px и ниже).
  const isAdaptive = useIsAdaptive(993);
  const [navigationPath, setNavigationPath] = useState<Key[]>([]);
  const pendingNavigationFocus = useRef(false);
  const treeContainerRef = useRef<HTMLDivElement>(null);
  const activeTreeKey = useRef<Key | null>(null);
  const treeHasFocus = useRef(false);

  function filterCheckedKeys(value: TCheckedKeys, validKeys: Set<Key>): TCheckedKeys {
    const filterKeys = (keysToFilter: Key[]) => keysToFilter.filter(key => validKeys.has(key));

    if (Array.isArray(value)) {
      const filtered = filterKeys(value);
      return filtered.length === value.length ? value : filtered;
    }

    const checked = filterKeys(value.checked);
    const halfChecked = filterKeys(value.halfChecked);
    return checked.length === value.checked.length && halfChecked.length === value.halfChecked.length
      ? value
      : { checked, halfChecked };
  }

  function collectTreeKeys(nodes: TNodeItem[]): Set<Key> {
    const validKeys = new Set<Key>();
    const collect = (items: TNodeItem[]) => {
      items.forEach(node => {
        validKeys.add(node.key);
        if (node.children) collect(node.children);
      });
    };

    collect(nodes);
    return validKeys;
  }

  const validTreeKeys = useMemo(() => collectTreeKeys(treeData), [treeData]);
  const reconciledCheckedKeys = filterCheckedKeys(checkedKeys, validTreeKeys);
  const keys = Array.isArray(reconciledCheckedKeys) ? reconciledCheckedKeys : reconciledCheckedKeys.checked;

  useEffect(() => {
    setCheckedKeys(current => filterCheckedKeys(current, validTreeKeys));
  }, [validTreeKeys]);

  useEffect(() => {
    setDraggedTreeData(current => (current && current.source !== propsData ? null : current));
  }, [propsData]);

  function updateCheckedKeys(next: TCheckedKeys) {
    setCheckedKeys(filterCheckedKeys(next, validTreeKeys));
  }

  function handleExpand(key: Key) {
    setExpandedKeys(prev => (prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]));
  }

  function isInteractiveClickTarget(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false;

    const interactiveSelector = [
      'a[href]',
      'area[href]',
      'button',
      'input:not([type="hidden"])',
      'select',
      'textarea',
      'summary',
      '[contenteditable="true"]',
      '[tabindex]:not([tabindex="-1"])',
      '[role="button"]',
      '[role="link"]',
      '[role="checkbox"]',
      '[role="switch"]',
      '[role="menuitem"]',
      '[role="option"]',
      '[role="radio"]',
      '[role="slider"]',
      '[role="textbox"]',
      '[data-tree-node-action]'
    ].join(',');
    return Boolean(target.closest(interactiveSelector));
  }

  function resolveNavigationPath(nodes: TNodeItem[], path: Key[]): TNodeItem[] {
    const resolved: TNodeItem[] = [];
    let currentNodes = nodes;

    for (const key of path) {
      const node = currentNodes.find(item => item.key === key);
      if (!node) break;
      resolved.push(node);
      currentNodes = node.children || [];
    }

    return resolved;
  }

  const activePath = useMemo(() => resolveNavigationPath(treeData, navigationPath), [treeData, navigationPath]);
  const effectiveNavigationPath = activePath.map(node => node.key);
  const activeNode = activePath[activePath.length - 1];
  const navigationPathIsValid =
    effectiveNavigationPath.length === navigationPath.length &&
    effectiveNavigationPath.every((key, index) => key === navigationPath[index]);
  const activeNodeHasChildren = Boolean(activeNode?.children?.length);
  const validPathLength = activePath.reduce((length, node, index) => (node.children?.length ? index + 1 : length), 0);
  const deepestNavigablePathLength = navigationPathIsValid ? validPathLength : effectiveNavigationPath.length;

  useEffect(() => {
    if (navigationPath.length !== deepestNavigablePathLength) {
      setNavigationPath(effectiveNavigationPath.slice(0, deepestNavigablePathLength));
    }
  }, [deepestNavigablePathLength, effectiveNavigationPath, navigationPath.length, navigationPathIsValid]);

  const visibleTreeData =
    isAdaptive && navigationPathIsValid && activeNodeHasChildren ? activeNode.children!.map(normalizeNode) : rcTreeData;

  useEffect(() => {
    if (!isAdaptive || !pendingNavigationFocus.current) return;
    pendingNavigationFocus.current = false;
    treeContainerRef.current?.querySelector<HTMLInputElement>('input[aria-label="for screen reader"]')?.focus();
  }, [isAdaptive, navigationPath, visibleTreeData]);
  function renderNodeLabel(node: TNodeItem | undefined): React.ReactNode {
    if (!node) return null;
    if (typeof node.title === 'function') {
      const titleRenderer = node.title;
      return titleRenderer({ key: node.key, title: titleRenderer });
    }
    return node.title;
  }

  function navigateToNode(key: Key) {
    setNavigationPath(current => [...resolveNavigationPath(treeData, current).map(node => node.key), key]);
  }

  function navigateToNodeFromKeyboard(key: Key) {
    pendingNavigationFocus.current = true;
    navigateToNode(key);
  }

  function goToParent() {
    setNavigationPath(current =>
      resolveNavigationPath(treeData, current)
        .slice(0, -1)
        .map(node => node.key)
    );
  }

  const handleDrop = (info: any) => {
    const dropKey = info.node.key;
    const dragKey = info.dragNode.key;
    const rawDropPosition = info.dropPosition;
    const dropToGap = info.dropToGap;

    let relativeDropPosition: number;

    if (dropToGap) {
      const posArr = String(info.node.pos || '').split('-');
      const nodeIndex = Number(posArr[posArr.length - 1]) || 0;
      relativeDropPosition = rawDropPosition <= nodeIndex ? -1 : 1;
    } else {
      relativeDropPosition = 0;
    }

    let actualDropKey = dropKey;
    let actualDropToGap = dropToGap;

    if (dropToGap === false) {
      const findNodeByKey = (nodes: TNodeItem[], key: string): TNodeItem | null => {
        for (const node of nodes) {
          if (node.key === key) return node;
          if (node.children) {
            const found = findNodeByKey(node.children, key);
            if (found) return found;
          }
        }
        return null;
      };

      const parentNode = findNodeByKey(treeData, dropKey);

      if (parentNode?.children && parentNode.children.length > 0) {
        actualDropKey = parentNode.children[0].key;
        actualDropToGap = true;
        relativeDropPosition = -1;
      }
    }

    if (onDrop) {
      const dropEvent: TDropEvent = {
        ...info,
        dragNode: info.dragNode,
        dragNodesKeys: info.dragNodesKeys || [dragKey],
        dropPosition: relativeDropPosition,
        dropToGap: actualDropToGap
      };
      onDrop(dropEvent);
    }

    const cloneTree = (nodes: TNodeItem[]): TNodeItem[] =>
      nodes.map(node => ({
        ...node,
        ...(node.children ? { children: cloneTree(node.children) } : {})
      }));
    const data = cloneTree(treeData);

    const findSiblingIndex = (
      nodes: TNodeItem[],
      dragKey: Key,
      targetKey: Key
    ): { dragIndex: number; targetIndex: number; parent: TNodeItem[] } | null => {
      for (const node of nodes) {
        if (node.children) {
          const dragIdx = node.children.findIndex(child => child.key === dragKey);
          const targetIdx = node.children.findIndex(child => child.key === targetKey);

          if (dragIdx !== -1 && targetIdx !== -1) {
            return { dragIndex: dragIdx, targetIndex: targetIdx, parent: node.children };
          }

          const result = findSiblingIndex(node.children, dragKey, targetKey);
          if (result) return result;
        }
      }
      return null;
    };

    let siblingInfo = findSiblingIndex(data, dragKey, actualDropKey);

    if (!siblingInfo) {
      const findChildInParent = (
        nodes: TNodeItem[],
        parentKey: Key,
        dragKey: Key
      ): { dragIndex: number; parent: TNodeItem[] } | null => {
        for (const node of nodes) {
          if (node.key === parentKey && node.children) {
            const dragIdx = node.children.findIndex(child => child.key === dragKey);
            if (dragIdx !== -1) {
              return { dragIndex: dragIdx, parent: node.children };
            }
          }
          if (node.children) {
            const result = findChildInParent(node.children, parentKey, dragKey);
            if (result) return result;
          }
        }
        return null;
      };

      const parentInfo = findChildInParent(data, actualDropKey, dragKey);
      if (parentInfo) {
        siblingInfo = {
          dragIndex: parentInfo.dragIndex,
          targetIndex: 0, // всегда на первое место
          parent: parentInfo.parent
        };
      } else if (actualDropKey !== dropKey) {
        const findParentAndSibling = (
          nodes: TNodeItem[],
          childKey: Key,
          dragKey: Key
        ): { dragIndex: number; parent: TNodeItem[] } | null => {
          for (const node of nodes) {
            if (node.children) {
              const childExists = node.children.some(child => child.key === childKey);
              if (childExists) {
                const dragIdx = node.children.findIndex(child => child.key === dragKey);
                if (dragIdx !== -1) {
                  return { dragIndex: dragIdx, parent: node.children };
                }
              }
              const result = findParentAndSibling(node.children, childKey, dragKey);
              if (result) return result;
            }
          }
          return null;
        };

        const redirectInfo = findParentAndSibling(data, actualDropKey, dragKey);
        if (redirectInfo) {
          siblingInfo = {
            dragIndex: redirectInfo.dragIndex,
            targetIndex: 0,
            parent: redirectInfo.parent
          };
        }
      }
    }

    const dragNode = findAndRemoveNode(data, dragKey);

    const originalDragIndex = siblingInfo?.dragIndex ?? -1;
    addNodeAtKey(data, actualDropKey, dragNode, relativeDropPosition, actualDropToGap, originalDragIndex);

    setDraggedTreeData({ source: propsData, data });
    if (onDataAfterDrag) onDataAfterDrag(data);
  };

  const handleDragStart = (event: TDragEvent) => {
    setDragging(String(event.node.key));
    onDragStart && onDragStart(event);
  };

  const handleDragEnd = (event: TDragEvent) => {
    setDragging(null);
    onDragEnd && onDragEnd(event);
  };

  const handleCheck = (_: TCheckedKeys, { checked, node }: { checked: boolean; node: TNodeItem }) => {
    const nodeKey = node?.key;
    let updatedKeys: Key[] = [];

    const updateSimpleKeys = (key: Key, isChecked: boolean): Key[] => {
      const allKeys = new Set(keys);
      if (isChecked) {
        allKeys.add(key);
      } else {
        allKeys.delete(key);
      }
      return Array.from(allKeys);
    };

    updatedKeys = checkableSimple
      ? updateSimpleKeys(nodeKey, checked)
      : updateParentKeys(nodeKey, keys, treeData, checked);

    updatedKeys = updatedKeys.filter(key => validTreeKeys.has(key));

    updateCheckedKeys(updatedKeys);

    onSelectedNode?.({
      currentKey: nodeKey,
      allSelectedKeys: updatedKeys,
      isChecked: Boolean(updatedKeys.includes(nodeKey))
    });
  };

  const renderSwitcherIcon = (node: TNodeItem) => {
    if (!node.children || node.children.length === 0) return null;

    const isExpanded = expandedKeys.includes(node.key);
    return (
      <span
        onClick={e => {
          e.stopPropagation();
          if (!isAdaptive) handleExpand(node.key);
        }}
        className={clsx(styles.switcher, isExpanded && styles['switcher-open'])}
      >
        ▶
      </span>
    );
  };

  const getNodeCheckState = (node: TNodeItem): boolean | null => {
    if (!node.children || node.children.length === 0) return null;

    const childStates = node.children.map(child => {
      const isDirectlyChecked = keys.includes(child.key);
      const childrenState = getNodeCheckState(child);

      if (isDirectlyChecked || childrenState === true) return true;
      if (childrenState === null) return null;
      return false;
    });

    if (childStates.every(state => state === true)) return true;
    if (childStates.every(state => state === false)) return false;
    return null;
  };

  const hasAnyCheckedDescendant = (node: TNodeItem): boolean => {
    if (!node.children || node.children.length === 0) return false;

    return node.children.some(child => {
      const isDirectlyChecked = keys.includes(child.key);
      const hasCheckedChildren = hasAnyCheckedDescendant(child);
      return isDirectlyChecked || hasCheckedChildren;
    });
  };

  const renderTitle = (node: TNodeItem) => {
    const originalTitleRenderer = titleRenderers.current.get(node);
    let isMultiple: boolean, isChecked: boolean;

    if (checkableSimple) {
      // В простом режиме - нет multiple и чекбокс отмечен только если его ключ в списке
      isMultiple = false;
      isChecked = keys.includes(node.key);
    } else {
      const nodeCheckState = getNodeCheckState(node);
      const isDirectlyChecked = keys.includes(node.key);
      const hasCheckedDescendants = hasAnyCheckedDescendant(node);

      isMultiple = nodeCheckState === null && hasCheckedDescendants;

      isChecked = isDirectlyChecked || nodeCheckState === true || isMultiple;
    }

    const hasChildren = Boolean(node.children?.length);

    return (
      <div
        className={clsx(
          styles['node-content'],
          dragging === node.key && styles.dragging,
          node.disabled && styles['node-disabled'],
          node.styles?.nodeContentClassName
        )}
        style={{ ...node.styles?.nodeContentStyle }}
        data-checked={isChecked}
        data-disabled={node.disabled}
        data-disable-draggable={node.disableDraggable}
        data-has-children={isAdaptive && hasChildren}
        onClick={event => {
          if (!isAdaptive || !hasChildren || node.disabled || isInteractiveClickTarget(event.target)) return;
          activeTreeKey.current = node.key;
          navigateToNode(node.key);
        }}
      >
        <div
          className={clsx(styles['node-title'], node.styles?.nodeTitleClassName)}
          style={node.styles?.nodeTitleStyle}
        >
          {node.icon ? (
            <span
              className={styles['custom-icon']}
              style={{
                cursor: node.children && node.children.length > 0 ? 'pointer' : 'default'
              }}
            >
              {node.icon}
            </span>
          ) : (
            !isAdaptive && renderSwitcherIcon(node)
          )}
          {(checkable || checkableSimple) && (
            <Checkbox
              className={styles['node-checkbox']}
              data-tree-node-action
              checked={isChecked}
              multiple={isMultiple}
              disabled={node.disabled}
              onChange={() => {
                if (node.disabled) return;
                handleCheck(isChecked ? [] : [node.key], {
                  node,
                  checked: !isChecked
                });
              }}
            />
          )}
          <span>
            {originalTitleRenderer ? (
              originalTitleRenderer({ key: node.key, title: originalTitleRenderer })
            ) : (
              <Typography color={'var(--steel-90)'} variant={TITLE_VARIANT_BY_ROW_HEIGHT[rowHeight]}>
                {typeof node.title === 'function' ? null : node.title}
              </Typography>
            )}
          </span>
        </div>
        {((isAdaptive && hasChildren && !node.icon) || node?.rightSideControls) && (
          <div className={styles['node-actions']}>
            {node?.rightSideControls && (
              <span className={styles['right-side-controls']} data-tree-node-action>
                {node.rightSideControls}
              </span>
            )}
            {isAdaptive && hasChildren && !node.icon && (
              <span className={styles['drilldown-chevron']} aria-hidden="true">
                <Icon name="IconChevronArrowRightOutlined24" containerSize={24} />
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={treeContainerRef}
      className={clsx(styles['custom-rc-tree'], {
        [styles['not-selectable']]: !selectable,
        [styles['is-dragging']]: dragging !== null
      })}
      style={{ ['--row-height' as string]: isAdaptive ? '48px' : ROW_PX_HEIGHTS[rowHeight] }}
    >
      {isAdaptive && navigationPathIsValid && navigationPath.length > 0 && (
        <div className={styles['drilldown-header']}>
          <Button
            type="button"
            className={styles['drilldown-back']}
            variant="secondary"
            color="grey"
            size="m"
            iconButton={<Icon name="IconArrowLeftOutlined24" containerSize={24} />}
            onClick={goToParent}
            onKeyDown={event => {
              if (event.key !== 'Enter' && event.key !== ' ') return;
              event.preventDefault();
              goToParent();
            }}
            aria-label="Назад"
          />
          {activeNode && (
            <Typography className={styles['drilldown-heading']} variant="Heading4" color="var(--steel-70)">
              {renderNodeLabel(activeNode)}
            </Typography>
          )}
        </div>
      )}
      <Tree<TNodeItem>
        className={styles['rc-tree']}
        treeData={visibleTreeData}
        onKeyDown={event => {
          const focusedTreeItem = (event.target as HTMLElement).closest('[role="treeitem"]');
          const treeInput = treeContainerRef.current?.querySelector('input[aria-label="for screen reader"]');
          if (
            !isAdaptive ||
            (event.key !== 'Enter' && event.key !== ' ') ||
            (isInteractiveClickTarget(event.target) && !focusedTreeItem && event.target !== treeInput) ||
            (!focusedTreeItem && !treeHasFocus.current)
          ) {
            return;
          }

          const activeNode =
            visibleTreeData.find(node => node.key === activeTreeKey.current) ??
            (event.target === treeInput ? visibleTreeData[0] : undefined);
          if (!activeNode?.children?.length || activeNode.disabled) return;

          event.preventDefault();
          event.stopPropagation();
          navigateToNodeFromKeyboard(activeNode.key);
        }}
        onActiveChange={key => {
          activeTreeKey.current = key;
        }}
        onFocus={() => {
          treeHasFocus.current = true;
        }}
        onBlur={() => {
          treeHasFocus.current = false;
          activeTreeKey.current = null;
        }}
        draggable={
          draggable
            ? (node: any) => {
                const nodeData = node as TNodeItem;
                return !nodeData.disabled && !nodeData.disableDraggable;
              }
            : false
        }
        onDrop={handleDrop}
        checkedKeys={reconciledCheckedKeys}
        titleRender={renderTitle}
        switcherIcon={() => null}
        checkable={false}
        selectable={false}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        expandedKeys={isAdaptive ? [] : expandedKeys}
        allowDrop={({ dragNode, dropNode, dropPosition }) => {
          const dropNodeData = dropNode as any as TNodeItem;

          if (dropNodeData.disabled) {
            return false;
          }

          if (sameLevelDragOnly) {
            const dragNodeData = dragNode as any as TNodeItem;

            const dragLevel = getNodeLevel(dragNodeData.key, treeData);
            const dropLevel = getNodeLevel(dropNodeData.key, treeData);

            if (dropPosition === 0) {
              if (!dropNodeData.children || dropNodeData.children.length === 0) {
                return false;
              }

              const firstChildLevel = dropLevel + 1;
              return dragLevel === firstChildLevel;
            }

            return dragLevel === dropLevel;
          }

          return true;
        }}
      />
    </div>
  );
};
