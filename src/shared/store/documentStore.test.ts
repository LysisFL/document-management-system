import { describe, it, expect, beforeEach } from 'vitest';
import { useDocumentStore } from './documentStore';
import type { Document } from '../types';

describe('documentStore', () => {
  beforeEach(() => {
    // Reset store before each test
    useDocumentStore.setState({ documents: [] });
  });

  describe('addDocument', () => {
    it('should add a document to the store', () => {
      const newDoc: Document = {
        id: '1',
        name: 'test.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Uploaded',
        signerEmails: [],
      };

      useDocumentStore.getState().addDocument(newDoc);

      const documents = useDocumentStore.getState().documents;
      expect(documents).toHaveLength(1);
      expect(documents[0]).toEqual(newDoc);
    });

    it('should maintain multiple documents', () => {
      const doc1: Document = {
        id: '1',
        name: 'doc1.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Uploaded',
        signerEmails: [],
      };

      const doc2: Document = {
        id: '2',
        name: 'doc2.pdf',
        size: 2000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Uploaded',
        signerEmails: [],
      };

      useDocumentStore.getState().addDocument(doc1);
      useDocumentStore.getState().addDocument(doc2);

      const documents = useDocumentStore.getState().documents;
      expect(documents).toHaveLength(2);
    });
  });

  describe('addSignerEmails', () => {
    it('should add signer emails and change status to Pending', () => {
      const doc: Document = {
        id: '1',
        name: 'test.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Uploaded',
        signerEmails: [],
      };

      useDocumentStore.getState().addDocument(doc);
      useDocumentStore.getState().addSignerEmails('1', ['signer@example.com']);

      const document = useDocumentStore.getState().documents[0];
      expect(document.signerEmails).toEqual(['signer@example.com']);
      expect(document.status).toBe('Pending');
    });

    it('should handle multiple signers', () => {
      const doc: Document = {
        id: '1',
        name: 'test.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Uploaded',
        signerEmails: [],
      };

      useDocumentStore.getState().addDocument(doc);
      useDocumentStore.getState().addSignerEmails('1', [
        'first@example.com',
        'second@example.com',
      ]);

      const document = useDocumentStore.getState().documents[0];
      expect(document.signerEmails).toHaveLength(2);
      expect(document.signerEmails).toContain('first@example.com');
      expect(document.signerEmails).toContain('second@example.com');
    });
  });

  describe('signDocument', () => {
    it('should change document status to Signed', () => {
      const doc: Document = {
        id: '1',
        name: 'test.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Pending',
        signerEmails: ['signer@example.com'],
      };

      useDocumentStore.getState().addDocument(doc);
      useDocumentStore.getState().signDocument('1');

      const document = useDocumentStore.getState().documents[0];
      expect(document.status).toBe('Signed');
    });

    it('should only affect the specified document', () => {
      const doc1: Document = {
        id: '1',
        name: 'doc1.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Pending',
        signerEmails: ['signer@example.com'],
      };

      const doc2: Document = {
        id: '2',
        name: 'doc2.pdf',
        size: 2000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Pending',
        signerEmails: ['signer@example.com'],
      };

      useDocumentStore.getState().addDocument(doc1);
      useDocumentStore.getState().addDocument(doc2);
      useDocumentStore.getState().signDocument('1');

      const documents = useDocumentStore.getState().documents;
      expect(documents[0].status).toBe('Signed');
      expect(documents[1].status).toBe('Pending');
    });
  });

  describe('declineDocument', () => {
    it('should change document status to Declined', () => {
      const doc: Document = {
        id: '1',
        name: 'test.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Pending',
        signerEmails: ['signer@example.com'],
      };

      useDocumentStore.getState().addDocument(doc);
      useDocumentStore.getState().declineDocument('1');

      const document = useDocumentStore.getState().documents[0];
      expect(document.status).toBe('Declined');
    });
  });

  describe('retryDocument', () => {
    it('should change declined document status back to Pending', () => {
      const doc: Document = {
        id: '1',
        name: 'test.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Declined',
        signerEmails: ['signer@example.com'],
      };

      useDocumentStore.getState().addDocument(doc);
      useDocumentStore.getState().retryDocument('1');

      const document = useDocumentStore.getState().documents[0];
      expect(document.status).toBe('Pending');
    });
  });

  describe('updateDocument', () => {
    it('should update specific document properties', () => {
      const doc: Document = {
        id: '1',
        name: 'test.pdf',
        size: 1000,
        type: 'application/pdf',
        uploadedAt: new Date(),
        status: 'Uploaded',
        signerEmails: [],
      };

      useDocumentStore.getState().addDocument(doc);
      useDocumentStore.getState().updateDocument('1', { name: 'updated.pdf' });

      const document = useDocumentStore.getState().documents[0];
      expect(document.name).toBe('updated.pdf');
      expect(document.size).toBe(1000); // Other properties unchanged
    });
  });
});

