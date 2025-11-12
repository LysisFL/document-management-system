import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useRecentBatch } from './useRecentBatch';
import { useDocumentStore } from '../../shared/store';
import type { Document } from '../../shared/types';

describe('useRecentBatch', () => {
  beforeEach(() => {
    useDocumentStore.setState({ documents: [] });
  });

  it('should return empty array when no documents exist', () => {
    const { result } = renderHook(() => useRecentBatch());
    
    expect(result.current).toEqual([]);
  });

  it('should return only uploaded documents', () => {
    const now = new Date();
    
    act(() => {
      useDocumentStore.setState({
        documents: [
          {
            id: '1',
            name: 'doc1.pdf',
            size: 1000,
            type: 'application/pdf',
            uploadedAt: now,
            status: 'Uploaded',
            signerEmails: [],
          },
          {
            id: '2',
            name: 'doc2.pdf',
            size: 2000,
            type: 'application/pdf',
            uploadedAt: now,
            status: 'Pending',
            signerEmails: ['test@example.com'],
          },
        ] as Document[],
      });
    });

    const { result } = renderHook(() => useRecentBatch());
    
    expect(result.current).toHaveLength(1);
    expect(result.current[0].id).toBe('1');
    expect(result.current[0].status).toBe('Uploaded');
  });

  it('should return documents uploaded within 2 seconds', () => {
    const now = new Date();
    const oneSecondAgo = new Date(now.getTime() - 1000);
    const threeSecondsAgo = new Date(now.getTime() - 3000);
    
    act(() => {
      useDocumentStore.setState({
        documents: [
          {
            id: '1',
            name: 'doc1.pdf',
            size: 1000,
            type: 'application/pdf',
            uploadedAt: now,
            status: 'Uploaded',
            signerEmails: [],
          },
          {
            id: '2',
            name: 'doc2.pdf',
            size: 2000,
            type: 'application/pdf',
            uploadedAt: oneSecondAgo,
            status: 'Uploaded',
            signerEmails: [],
          },
          {
            id: '3',
            name: 'doc3.pdf',
            size: 3000,
            type: 'application/pdf',
            uploadedAt: threeSecondsAgo,
            status: 'Uploaded',
            signerEmails: [],
          },
        ] as Document[],
      });
    });

    const { result } = renderHook(() => useRecentBatch());
    
    // Should only include documents within 2 second window
    expect(result.current).toHaveLength(2);
    expect(result.current.map(d => d.id)).toEqual(['1', '2']);
  });

  it('should sort documents by upload time (most recent first)', () => {
    const now = new Date();
    const oneSecondAgo = new Date(now.getTime() - 1000);
    
    act(() => {
      useDocumentStore.setState({
        documents: [
          {
            id: '1',
            name: 'doc1.pdf',
            size: 1000,
            type: 'application/pdf',
            uploadedAt: oneSecondAgo,
            status: 'Uploaded',
            signerEmails: [],
          },
          {
            id: '2',
            name: 'doc2.pdf',
            size: 2000,
            type: 'application/pdf',
            uploadedAt: now,
            status: 'Uploaded',
            signerEmails: [],
          },
        ] as Document[],
      });
    });

    const { result } = renderHook(() => useRecentBatch());
    
    // Should be sorted with most recent first
    expect(result.current[0].id).toBe('2');
    expect(result.current[1].id).toBe('1');
  });
});

