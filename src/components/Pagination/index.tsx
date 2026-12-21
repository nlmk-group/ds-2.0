import React, { FC, useCallback } from 'react';

import Button from '@components/Button';
import IconChevronArrowLeftOutlined16 from '@components/Icon/IconsDirectory/System/ChevronArrowLeftOutlined/16';
import IconChevronArrowRightOutlined16 from '@components/Icon/IconsDirectory/System/ChevronArrowRightOutlined/16';
import OptionItem from '@components/OptionItem';
import SimpleSelect from '@components/SimpleSelect';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { IPaginationProps } from './types';

import styles from './Pagination.module.scss';

import { ComplexButtons, PlainButtons } from './subcomponents';

const DEFAULT_PAGE_SIZES = [10, 20, 30, 50, 100];

/**
 * Компонент Pagination для постраничной навигации.
 * Поддерживает два режима отображения: простой (до 5 страниц) и сложный (более 5 страниц).
 * Может включать селектор для выбора количества элементов на странице.
 *
 * @param {object} props - Свойства компонента Pagination.
 * @param {number} props.currentPage - Текущая активная страница.
 * @param {Dispatch<SetStateAction<number>>} props.setCurrentPage - Функция для изменения текущей страницы.
 * @param {number} [props.elementsPerPage=10] - Количество элементов, отображаемых на одной странице.
 * @param {Dispatch<SetStateAction<number>>} [props.setElementsPerPage] - Функция для изменения количества элементов на странице.
 * @param {number} props.maxPageCount - Общее количество страниц.
 * @param {string} [props.className] - Дополнительный CSS-класс для стилизации компонента.
 * @param {boolean} [props.withSelect=false] - Флаг для отображения селектора количества элементов на странице.
 * @param {number[]} [props.pageSizes=[10,20,30,50,100]] - Массив доступных значений для выбора количества элементов на странице.
 * @param {(page: number) => void} [props.onPageChange] - Колбэк, вызываемый при изменении страницы.
 * @param {(pageSize: number) => void} [props.onPageSizeChange] - Колбэк, вызываемый при изменении количества элементов на странице.
 * @param {string} [props.itemsLabel='записей'] - Текст для отображения рядом с числом в селекте (например, "записей", "элементов", "строк").
 * @returns {JSX.Element} Компонент пагинации.
 *
 */
const Pagination: FC<IPaginationProps> = ({
  currentPage,
  setCurrentPage,
  elementsPerPage = 10,
  setElementsPerPage,
  maxPageCount,
  className,
  withSelect = false,
  mode = withSelect ? 'both' : 'pages',
  pageSizes = DEFAULT_PAGE_SIZES,
  onPageChange,
  onPageSizeChange,
  itemsLabel = 'записей'
}) => {
  const isPlainButtons = maxPageCount <= 5;

  const handlePageChange = useCallback(
    (newPage: number) => {
      setCurrentPage?.(newPage);
      onPageChange?.(newPage);
    },
    [setCurrentPage, onPageChange]
  );

  const handlePageSizeChange = useCallback(
    (selectedValue: string | number) => {
      const newSize = Number(selectedValue);
      setElementsPerPage?.(newSize);
      onPageSizeChange?.(newSize);
      handlePageChange(1);
    },
    [setElementsPerPage, onPageSizeChange, handlePageChange]
  );

  const handlePrevPage = useCallback(() => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  }, [currentPage, handlePageChange]);

  const handleNextPage = useCallback(() => {
    if (currentPage < maxPageCount) {
      handlePageChange(currentPage + 1);
    }
  }, [currentPage, maxPageCount, handlePageChange]);

  const setPageWrapper = useCallback(
    (page: number) => {
      handlePageChange(page);
    },
    [handlePageChange]
  );

  const generateDisplayValue = useCallback((value: number) => `${value} ${itemsLabel}`, [itemsLabel]);

  return (
    <div className={clsx(styles.pagination, className)}>
      <div className={styles.panel}>
        {mode !== 'pages' && (
          <div className={styles.show}>
            <div className={styles.showTitle} data-ui-pagination-select-title>
              Отображать
            </div>
            <SimpleSelect
              value={elementsPerPage?.toString()}
              displayValue={generateDisplayValue(elementsPerPage || 10)}
              onChange={handlePageSizeChange}
              withPortal
              className={styles.select}
              data-ui-pagination-select
            >
              {pageSizes.map(pageSize => (
                <OptionItem
                  key={pageSize}
                  value={pageSize.toString()}
                  label={pageSize.toString()}
                  data-ui-pagination-select-item
                >
                  <Typography variant="Body1-Medium">
                    {pageSize} {itemsLabel}
                  </Typography>
                </OptionItem>
              ))}
            </SimpleSelect>
          </div>
        )}
        {mode !== 'rows' && (
          <div className={styles.controls}>
            <div className={styles.chevronWrapper}>
              <Button
                type="button"
                className={clsx(styles.chevron, styles.left)}
                iconButton={<IconChevronArrowLeftOutlined16 />}
                color="grey"
                variant="secondary"
                size="xs"
                onClick={handlePrevPage}
                disabled={currentPage <= 1}
                aria-label="Предыдущая страница"
                data-ui-pagination-button-chevron-left
              />
            </div>
            {isPlainButtons ? (
              <PlainButtons
                maxPageCount={maxPageCount}
                currentPage={currentPage}
                setCurrentPage={setPageWrapper}
                start={0}
                data-ui-pagination-buttons-plain
              />
            ) : (
              <ComplexButtons
                maxPageCount={maxPageCount}
                currentPage={currentPage}
                setCurrentPage={setPageWrapper}
                data-ui-pagination-buttons-complex
              />
            )}
            <div className={styles.chevronWrapper}>
              <Button
                type="button"
                className={clsx(styles.chevron, styles.right)}
                iconButton={<IconChevronArrowRightOutlined16 />}
                color="grey"
                variant="secondary"
                size="xs"
                onClick={handleNextPage}
                disabled={currentPage >= maxPageCount}
                aria-label="Следующая страница"
                data-ui-pagination-button-chevron-right
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export { Pagination };
export default Pagination;
