import { memo } from 'react';
import { Badge } from '../../shared/components';
import { useDocumentItem, type DocumentItemProps } from './DocumentItem.controller';
import { DocumentActions } from './DocumentActions';

export const DocumentItem = memo(({ document }: DocumentItemProps) => {
  const { formattedSize, formattedDate } = useDocumentItem({ document });

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 sm:gap-3 mb-2">
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0 mt-1"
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
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                {document.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 flex flex-col sm:flex-row sm:gap-1">
                <span>{formattedSize}</span>
                <span className="hidden sm:inline">•</span>
                <span>{formattedDate}</span>
              </p>
            </div>
          </div>

        </div>

        <div className="flex sm:flex-col justify-end sm:justify-start sm:ml-4">
          <Badge status={document.status} />
            </div>
          </div>

          {document.signerEmails.length > 0 && (
        <div className="flex items-start justify-between gap-3 mt-3">
          <div className="flex-1 pl-0 sm:pl-9 md:pl-11">
              <p className="text-xs sm:text-sm font-medium text-gray-700 mb-1">Signers:</p>
              <div className="flex flex-wrap gap-1">
                {document.signerEmails.map((email, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-xs text-gray-700 break-all"
                  >
                    {email}
                  </span>
                ))}
              </div>
            </div>

          {document.status === 'Declined' && (
            <div className="flex-shrink-0">
              <DocumentActions documentId={document.id} documentName={document.name} />
            </div>
          )}
        </div>
      )}
    </div>
  );
});

DocumentItem.displayName = 'DocumentItem';

