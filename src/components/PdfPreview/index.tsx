import React, { FC, useEffect, useState } from 'react';

import Spinner from '@components/Spinner';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { TPdfPreviewProps } from './types';

import styles from './PdfPreview.module.scss';

/**
 * Компонент для предварительного просмотра PDF файлов
 * @component
 * @param {TPdfPreviewProps} props - Свойства компонента
 * @param {BlobPart | null} props.data - Данные PDF файла в формате blob
 * @param {boolean} [props.loading] - Флаг состояния загрузки
 * @param {CSSProperties} [props.style] - Дополнительные CSS стили
 * @param {string} [props.errorMessage] - Сообщение об ошибке при неудачной загрузке
 * @param {string} [props.emptyMessage] - Текст для отображения, когда файл не выбран
 * @returns {JSX.Element} Компонент предпросмотра PDF
 */

const PdfPreview: FC<TPdfPreviewProps> = ({
  data,
  loading,
  style,
  errorMessage,
  emptyMessage = 'Выберите PDF файл для просмотра'
}) => {
  const [preview, setPreview] = useState<{ src?: string; error?: string }>({});

  useEffect(() => {
    if (!data) {
      setPreview({});
      return;
    }
    try {
      const src = URL.createObjectURL(new Blob([data], { type: 'application/pdf' }));
      setPreview({ src });
      return () => URL.revokeObjectURL(src);
    } catch (error) {
      setPreview({ error: error instanceof Error ? error.message : 'Ошибка обработки файла' });
    }
  }, [data]);

  if (loading) {
    return (
      <div
        className={clsx(styles['pdf-viewer'], styles['pdf-viewer--loading'])}
        style={style}
        data-testid="PDF_PREVIEW"
        data-ui-pdf
      >
        <Spinner />
      </div>
    );
  }

  if (preview.error) {
    return (
      <div
        className={clsx(styles['pdf-viewer'], styles['pdf-viewer--error'])}
        style={style}
        data-testid="PDF_PREVIEW"
        data-ui-pdf
      >
        <Typography color="var(--spectrum-red-50)" variant="Body1-Bold">
          {errorMessage || preview.error}
        </Typography>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        className={clsx(styles['pdf-viewer'], styles['pdf-viewer--empty'])}
        style={style}
        data-testid="PDF_PREVIEW"
        data-ui-pdf
      >
        <Typography variant="Body1-Bold" color="var(--steel-90)">
          {emptyMessage}
        </Typography>
      </div>
    );
  }

  return (
    <div className={styles['pdf-viewer']} style={style} data-testid="PDF_PREVIEW" data-ui-pdf>
      <embed src={preview.src} type="application/pdf" width="100%" height="100%" />
    </div>
  );
};

export { PdfPreview };
export default PdfPreview;
