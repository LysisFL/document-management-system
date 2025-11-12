import { useEffect, useRef } from 'react';
import { useDocumentStore } from '../../shared/store';
import { notifySuccess, notifyWarning } from '../../shared/services';

// Set waiting times and probabilities for the signing simulator
const MIN_DELAY = 3000;
const MAX_DELAY = 8000; 
const SIGN_PROBABILITY = 0.8; // 80% chance of signing

export const useSigningSimulator = () => {
  const documents = useDocumentStore((state) => state.documents);
  const signDocument = useDocumentStore((state) => state.signDocument);
  const declineDocument = useDocumentStore((state) => state.declineDocument);
  
  // Track documents that are currently being simulated to prevent duplicates
  const simulatingRef = useRef<Set<string>>(new Set());
  // Track active timeouts to clean them up only on unmount
  const timeoutsRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const pendingDocuments = documents.filter(
      (doc) => doc.status === 'Pending' && !simulatingRef.current.has(doc.id)
    );

    if (pendingDocuments.length === 0) {
      return;
    }

    pendingDocuments.forEach((doc) => {
      simulatingRef.current.add(doc.id);

      const delay = Math.random() * (MAX_DELAY - MIN_DELAY) + MIN_DELAY;

      const timeoutId = setTimeout(() => {
        const shouldSign = Math.random() < SIGN_PROBABILITY;

        if (shouldSign) {
          signDocument(doc.id);
          notifySuccess(`Document "${doc.name}" has been signed!`);
        } else {
          declineDocument(doc.id);
          notifyWarning(`Document "${doc.name}" has been declined.`);
        }

        simulatingRef.current.delete(doc.id);
        timeoutsRef.current.delete(doc.id);
      }, delay);

      timeoutsRef.current.set(doc.id, timeoutId);
    });
  }, [documents, signDocument, declineDocument]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
      timeoutsRef.current.clear();
      simulatingRef.current.clear();
    };
  }, []);
};

