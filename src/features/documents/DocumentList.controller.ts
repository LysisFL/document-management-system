import { useDocumentStore } from '../../shared/store';

export const useDocumentList = () => {
  const documents = useDocumentStore((state) => state.documents);

  return {
    documents,
  };
};

