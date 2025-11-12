import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import type { DropzoneOptions } from 'react-dropzone';
import { v4 as uuidv4 } from 'uuid';
import { useDocumentStore } from '../../shared/store';
import type { Document } from '../../shared/types';

const DROPZONE_CONFIG: DropzoneOptions = {
  accept: {
    'application/pdf': ['.pdf'],
    'application/msword': ['.doc'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  },
  maxSize: 10485760, // 10MB
};

export const useDocumentUploadZone = () => {
  const addDocument = useDocumentStore((state) => state.addDocument);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      acceptedFiles.forEach((file) => {
        const document: Document = {
          id: uuidv4(),
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date(),
          status: 'Uploaded',
          signerEmails: [],
        };
        addDocument(document);
      });
    },
    [addDocument]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    ...DROPZONE_CONFIG,
    onDrop,
  });

  return {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
  };
};

