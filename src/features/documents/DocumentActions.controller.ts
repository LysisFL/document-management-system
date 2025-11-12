import { useCallback } from 'react';
import { useDocumentStore } from '../../shared/store';
import { notifyRetry } from '../../shared/services';

export interface DocumentActionsProps {
  documentId: string;
  documentName: string;
}

export const useDocumentActions = ({ documentId, documentName }: DocumentActionsProps) => {
  const retryDocument = useDocumentStore((state) => state.retryDocument);

  const handleRetry = useCallback(() => {
    retryDocument(documentId);
    notifyRetry(`Document "${documentName}" has been resent for signing`);
  }, [retryDocument, documentId, documentName]);

  return {
    handleRetry,
  };
};


