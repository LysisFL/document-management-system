import { create } from 'zustand';
import type { Document, DocumentStatus } from '../types';

interface DocumentState {
  documents: Document[];
  addDocument: (document: Document) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  addSignerEmails: (id: string, emails: string[]) => void;
  signDocument: (id: string) => void;
  declineDocument: (id: string) => void;
  retryDocument: (id: string) => void;
}

export const useDocumentStore = create<DocumentState>((set) => ({
  documents: [],
  
  addDocument: (document) =>
    set((state) => ({
      documents: [...state.documents, document],
    })),
  
  updateDocument: (id, updates) =>
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id ? { ...doc, ...updates } : doc
      ),
    })),
  
  addSignerEmails: (id, emails) =>
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id
          ? { ...doc, signerEmails: emails, status: 'Pending' as DocumentStatus }
          : doc
      ),
    })),
  
  signDocument: (id) =>
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id ? { ...doc, status: 'Signed' as DocumentStatus } : doc
      ),
    })),
  
  declineDocument: (id) =>
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id ? { ...doc, status: 'Declined' as DocumentStatus } : doc
      ),
    })),
  
  retryDocument: (id) =>
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id ? { ...doc, status: 'Pending' as DocumentStatus } : doc
      ),
    })),
}));

