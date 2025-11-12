import { useMemo } from 'react';
import type { Document } from '../../shared/types';
import { formatFileSize, formatDate } from '../../shared/utils';

export interface DocumentItemProps {
  document: Document;
}

export const useDocumentItem = ({ document }: DocumentItemProps) => {
  const formattedSize = useMemo(() => formatFileSize(document.size), [document.size]);
  const formattedDate = useMemo(() => formatDate(document.uploadedAt), [document.uploadedAt]);

  return {
    formattedSize,
    formattedDate,
  };
};

