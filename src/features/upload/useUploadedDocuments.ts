import { useMemo } from 'react';
import { useDocumentStore } from '../../shared/store';
import type { Document } from '../../shared/types';

export const useUploadedDocuments = (): Document[] => {
  const documents = useDocumentStore((state) => state.documents);

  return useMemo(() => {
    return documents.filter((doc) => doc.status === 'Uploaded');
  }, [documents]);
};

