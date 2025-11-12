import classNames from 'classnames';
import { useDocumentUploadZone } from './DocumentUploadZone.controller';

export const DocumentUploadZone = () => {
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDocumentUploadZone();

  return (
    <div
      {...getRootProps()}
      className={classNames(
        'border-2 border-dashed rounded-lg p-6 sm:p-8 md:p-12 text-center cursor-pointer transition-colors',
        {
          'border-primary bg-primary-50': isDragActive && !isDragReject,
          'border-red-500 bg-red-50': isDragReject,
          'border-gray-300 hover:border-primary hover:bg-gray-50': !isDragActive && !isDragReject,
        }
      )}
      role="button"
      tabIndex={0}
      aria-label="Upload documents. Press Enter or Space to open file picker, or drag and drop files here."
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center space-y-2 sm:space-y-3">
        <svg
          className={classNames('w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16', {
            'text-primary': isDragActive && !isDragReject,
            'text-red-500': isDragReject,
            'text-gray-400': !isDragActive && !isDragReject,
          })}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        {isDragReject ? (
          <div>
            <p className="text-base sm:text-lg font-medium text-red-600">Invalid file type or size</p>
            <p className="text-xs sm:text-sm text-red-500 mt-1 px-2">Please upload PDF, DOC, or DOCX files (max 10MB)</p>
          </div>
        ) : isDragActive ? (
          <p className="text-base sm:text-lg font-medium text-primary">Drop the files here...</p>
        ) : (
          <div className="px-2">
            <p className="text-base sm:text-lg font-medium text-gray-700">
              <span className="hidden sm:inline">Drag and drop files here, or click to select</span>
              <span className="sm:hidden">Tap to select files</span>
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Supports: PDF, DOC, DOCX (max 10MB)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

