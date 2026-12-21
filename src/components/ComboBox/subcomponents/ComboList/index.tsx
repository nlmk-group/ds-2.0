import React, { useMemo } from 'react';

import Box from '@components/Box';
import Checkbox from '@components/Checkbox';
import IconDoneCheckOutlined24 from '@components/Icon/IconsDirectory/System/DoneCheckOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import Spinner from '@components/Spinner';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { IComboListProps } from './types';

import styles from './ComboList.module.scss';

import { useComboBoxValue, useSearchValue, useSetComboBoxValue } from '../../context';
import { useOptimalHeight, useOptimalWidth } from '../../hooks';
import { AllItemsCheckbox, InfiniteScrollTrigger, Search, VirtualizedResizableGrip } from '../../subcomponents';
import type { IComboBoxOption } from '../../types';

const ComboList = <T extends IComboBoxOption>({
  items,
  onChange,
  isSearch = false,
  isCheckAll = false,
  isLoading = false,
  isVirtualize = false,
  isMultiple = true,
  isInfinityLoading = false,
  isSingleChoiceCheckbox = false,
  infinityLoadingOptions
}: IComboListProps<T>) => {
  const setComboValue = useSetComboBoxValue();
  const comboBoxValue = useComboBoxValue();
  const searchValue = useSearchValue();

  useOptimalWidth(items, isMultiple);
  useOptimalHeight(items, isSearch, isCheckAll, isMultiple);

  const offsetItemLoadingId = infinityLoadingOptions?.offset
    ? items[items.length - infinityLoadingOptions.offset]?.id
    : null;

  const handleChange = (item: T) => {
    if (setComboValue) {
      setComboValue(previousValue => {
        const isCheck = Boolean(previousValue?.find(value => value.id === item.id));
        if (isCheck) {
          onChange?.([]);
          return [];
        }
        onChange?.([item]);
        return [item];
      });
    }
  };
  const handleMultiChange = (item: T) => {
    if (!setComboValue) return;

    setComboValue(previousValue => {
      const isCheck = Boolean(previousValue?.find(value => value.id === item.id));

      if (isCheck && previousValue) {
        const filteredValue = previousValue.filter(value => value.id !== item.id);
        onChange?.(filteredValue);
        return filteredValue;
      }

      const newValue = [...(previousValue ?? []), item];
      onChange?.(newValue);
      return newValue;
    });
  };

  const renderItem = (item: T) => {
    const isChecked = Boolean(comboBoxValue?.find(value => value.id === item.id));
    const isRenderInfinityLoadingAnchor = isInfinityLoading && item.id === offsetItemLoadingId;

    const hasDescription = Boolean(item.description);

    return (
      <div
        key={item.id}
        aria-disabled={item.disabled || undefined}
        className={clsx(styles.listItem, {
          [styles.listItemActive]: isChecked,
          [styles.listItemDisabled]: Boolean(item?.disabled),
          [styles.listItemWithDescription]: hasDescription
        })}
      >
        {(isMultiple || isSingleChoiceCheckbox) &&
          (hasDescription ? (
            <Box className={styles.listItemCheckboxWithDescription} gap={8} alignItems="center">
              <Checkbox
                checked={isChecked}
                disabled={Boolean(item?.disabled)}
                onChange={isSingleChoiceCheckbox ? () => handleChange(item) : () => handleMultiChange(item)}
                className={styles.listItemCheckbox}
              />
              <Box flexDirection="column" gap={4} className={styles.listItemTextColumn}>
                <Typography variant="Body1-Medium" className={styles.listItemLabel}>
                  {item.label}
                </Typography>
                <Typography variant="Body2-Medium" color="var(--steel-70)" className={styles.listItemDescription}>
                  {item.description}
                </Typography>
              </Box>
            </Box>
          ) : (
            <Checkbox
              checked={isChecked}
              disabled={Boolean(item?.disabled)}
              label={item.label}
              onChange={isSingleChoiceCheckbox ? () => handleChange(item) : () => handleMultiChange(item)}
              className={styles.listItemCheckbox}
            />
          ))}

        {!isMultiple && !isSingleChoiceCheckbox && (
          <Box className={styles.listItemLabelWrapper} gap={8} onClick={() => !item?.disabled && handleChange(item)}>
            <Box flexDirection="column" gap={4} className={styles.listItemTextColumn}>
              <Typography
                variant="Body1-Medium"
                className={clsx(styles.listItemLabel, {
                  [styles.labelBreak]: item.hasLineBreak,
                  [styles.listItemTextDisabled]: Boolean(item?.disabled)
                })}
              >
                {item.label}
              </Typography>
              {hasDescription && (
                <Typography variant="Body2-Medium" color="var(--steel-70)" className={styles.listItemDescription}>
                  {item.description}
                </Typography>
              )}
            </Box>
            {isChecked && (
              <Box className={styles.listItemDone} color="primary">
                <StaticIcon color="primary" glyph={IconDoneCheckOutlined24} />
              </Box>
            )}
          </Box>
        )}
        {isRenderInfinityLoadingAnchor && (
          <InfiniteScrollTrigger
            isVirtualize={isVirtualize}
            isLoading={isLoading}
            infinityLoadingOptions={infinityLoadingOptions}
          />
        )}
      </div>
    );
  };

  const filteredSearchItems = useMemo(() => {
    if (searchValue) {
      return items.filter(item => item.label.toLowerCase().includes(searchValue.trim().toLowerCase()));
    }

    return items;
  }, [searchValue, items]);

  return (
    <>
      {isLoading && <Spinner />}
      {isSearch && <Search />}
      {isCheckAll && <AllItemsCheckbox items={filteredSearchItems} onChange={onChange} />}
      {isVirtualize ? (
        <VirtualizedResizableGrip
          items={filteredSearchItems}
          renderItem={renderItem}
          classNameContainer={styles.listContainer}
          isCheckAll={isCheckAll}
          isSearch={isSearch}
        />
      ) : (
        <div className={styles.listContainer}>{filteredSearchItems.map(renderItem)}</div>
      )}
    </>
  );
};

export default ComboList;
