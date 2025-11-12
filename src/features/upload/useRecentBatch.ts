import { useMemo } from 'react';
import { useDocumentStore } from '../../shared/store';
import type { Document } from '../../shared/types';

const BATCH_THRESHOLD_MS = 2000; // 2 seconds

export const useRecentBatch = (): Document[] => {
  const documents = useDocumentStore((state) => state.documents);

  return useMemo(() => {
    const uploadedDocuments = documents.filter((doc) => doc.status === 'Uploaded');

    if (uploadedDocuments.length === 0) {
      return [];
    }

    const sorted = [...uploadedDocuments].sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );

    const mostRecentTime = new Date(sorted[0].uploadedAt).getTime();

    return sorted.filter((doc) => {
      const docTime = new Date(doc.uploadedAt).getTime();
      return mostRecentTime - docTime <= BATCH_THRESHOLD_MS;
    });
  }, [documents]);
};

