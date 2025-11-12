import classNames from 'classnames';
import type { DocumentStatus } from '../types';
import { Spinner } from './Spinner';

interface BadgeProps {
  status: DocumentStatus;
}

export const Badge = ({ status }: BadgeProps) => {
  const baseClasses = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium';
  
  const statusClasses: Record<DocumentStatus, string> = {
    Uploaded: 'bg-blue-100 text-blue-800',
    Pending: 'bg-yellow-100 text-yellow-800',
    Signed: 'bg-green-100 text-green-800',
    Declined: 'bg-red-100 text-red-800',
  };

  const renderIcon = () => {
    switch (status) {
      case 'Pending':
        return <Spinner size="sm" className="text-yellow-700" />;
      case 'Signed':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'Declined':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        );
      case 'Uploaded':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <span className={classNames(baseClasses, statusClasses[status])}>
      {renderIcon()}
      {status}
    </span>
  );
};

