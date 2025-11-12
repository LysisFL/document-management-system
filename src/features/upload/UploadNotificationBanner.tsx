import { useUploadNotificationBanner, type UploadNotificationBannerProps } from './UploadNotificationBanner.controller';

export const UploadNotificationBanner = ({ 
  recentBatch, 
  totalUploadedDocuments 
}: UploadNotificationBannerProps) => {
  const { message, instructionText } = useUploadNotificationBanner({ 
    recentBatch, 
    totalUploadedDocuments 
  });

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
      <p className="text-xs sm:text-sm text-blue-800">
        {message?.type === 'single' && (
          <>
            <span className="font-semibold">{message.documentName}</span> has been uploaded.
          </>
        )}

        {message?.type === 'multiple' && (
          <>
            <span className="font-semibold">{message.count} documents</span> have been uploaded:
            <span className="block mt-1">
              {message.documentNames.map((name, idx) => (
                <span key={`${name}-${idx}`}>
                  {idx > 0 && ', '}
                  <span className="font-semibold">{name}</span>
                </span>
              ))}
            </span>
          </>
        )}

        {message?.type === 'waiting' && (
          <>
            You have <span className="font-semibold">{message.count} documents</span> waiting for signers.
          </>
        )}

        <span className="block mt-2">
          {instructionText}
        </span>
      </p>
    </div>
  );
};

