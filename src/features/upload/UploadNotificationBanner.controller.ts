import { useMemo } from 'react';
import type { Document } from '../../shared/types';

export interface UploadNotificationBannerProps {
  recentBatch: Document[];
  totalUploadedDocuments: number;
}

export const useUploadNotificationBanner = ({ 
  recentBatch, 
  totalUploadedDocuments 
}: UploadNotificationBannerProps) => {
  const message = useMemo(() => {
    if (recentBatch.length > 0) {
      if (recentBatch.length === 1) {
        return {
          type: 'single' as const,
          documentName: recentBatch[0].name,
        };
      } else {
        return {
          type: 'multiple' as const,
          count: recentBatch.length,
          documentNames: recentBatch.map((doc) => doc.name),
        };
      }
    } else if (totalUploadedDocuments > 1) {
      return {
        type: 'waiting' as const,
        count: totalUploadedDocuments,
      };
    }
    return null;
  }, [recentBatch, totalUploadedDocuments]);

  const instructionText = useMemo(() => {
    const docCount = totalUploadedDocuments;
    const documentWord = docCount === 1 ? 'document' : 'documents';
    return `Please add signer emails below. They will be applied to all ${docCount} uploaded ${documentWord}.`;
  }, [totalUploadedDocuments]);

  return {
    message,
    instructionText,
  };
};

