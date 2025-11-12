import { DocumentItem } from './DocumentItem';
import { useDocumentList } from './DocumentList.controller';

export const DocumentList = () => {
  const { documents } = useDocumentList();

  if (documents.length === 0) {
    return (
      <div 
        className="bg-white rounded-lg shadow-sm p-8 sm:p-12 text-center border border-gray-200"
        role="status"
        aria-live="polite"
      >
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
          No documents yet
        </h3>
        <p className="text-sm sm:text-base text-gray-500">
          Upload your first document to get started
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 
        className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4"
        id="documents-heading"
      >
        Documents ({documents.length})
      </h2>
      <ul 
        className="space-y-3"
        aria-labelledby="documents-heading"
        role="list"
      >
        {documents.map((document) => (
          <li key={document.id}>
            <DocumentItem document={document} />
          </li>
        ))}
      </ul>
    </div>
  );
};

