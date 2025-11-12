export type DocumentStatus = 'Uploaded' | 'Pending' | 'Signed' | 'Declined';

export interface Document {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
  status: DocumentStatus;
  signerEmails: string[];
}

