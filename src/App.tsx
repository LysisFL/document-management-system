import { useMemo } from 'react';
import { Toaster } from 'react-hot-toast';
import { Header } from './shared';
import { 
  DocumentUploadZone, 
  useRecentBatch, 
  useUploadedDocuments, 
  UploadNotificationBanner,
  SignerEmailInput, 
  DocumentList, 
  useSigningSimulator 
} from './features';

export const App = () => {
  const recentBatch = useRecentBatch();
  const uploadedDocuments = useUploadedDocuments();
  useSigningSimulator();

  const documentIds = useMemo(
    () => uploadedDocuments.map((doc) => doc.id),
    [uploadedDocuments]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="space-y-6 sm:space-y-8">
          
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              Upload Document
            </h2>
            <DocumentUploadZone />
          </section>

          {uploadedDocuments.length > 0 && (
            <section>
              <UploadNotificationBanner 
                recentBatch={recentBatch} 
                totalUploadedDocuments={uploadedDocuments.length} 
              />
              <SignerEmailInput documentIds={documentIds} />
            </section>
          )}

          <section>
            <DocumentList />
          </section>
        </div>
      </main>
    </div>
  );
};
