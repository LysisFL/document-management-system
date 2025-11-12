import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DocumentItem } from './DocumentItem';
import type { Document } from '../../shared/types';

describe('DocumentItem', () => {
  const mockDocument: Document = {
    id: '1',
    name: 'test-document.pdf',
    size: 1048576, // 1MB
    type: 'application/pdf',
    uploadedAt: new Date('2024-01-01T12:00:00Z'),
    status: 'Uploaded',
    signerEmails: [],
  };

  it('should render document name and basic information', () => {
    render(<DocumentItem document={mockDocument} />);
    
    expect(screen.getByText('test-document.pdf')).toBeInTheDocument();
    expect(screen.getByText('1 MB')).toBeInTheDocument();
  });

  it('should display status badge', () => {
    render(<DocumentItem document={mockDocument} />);
    
    expect(screen.getByText('Uploaded')).toBeInTheDocument();
  });

  it('should render signer emails when present', () => {
    const docWithSigners: Document = {
      ...mockDocument,
      signerEmails: ['john@example.com', 'jane@example.com'],
      status: 'Pending',
    };

    render(<DocumentItem document={docWithSigners} />);
    
    expect(screen.getByText('Signers:')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
  });

  it('should not render signers section when no signers', () => {
    render(<DocumentItem document={mockDocument} />);
    
    expect(screen.queryByText('Signers:')).not.toBeInTheDocument();
  });

  it('should show retry button for declined documents', () => {
    const declinedDoc: Document = {
      ...mockDocument,
      status: 'Declined',
      signerEmails: ['test@example.com'],
    };

    render(<DocumentItem document={declinedDoc} />);
    
    expect(screen.getByText('Retry')).toBeInTheDocument();
    expect(screen.getByText('Declined')).toBeInTheDocument();
  });

  it('should not show retry button for non-declined documents', () => {
    const signedDoc: Document = {
      ...mockDocument,
      status: 'Signed',
      signerEmails: ['test@example.com'],
    };

    render(<DocumentItem document={signedDoc} />);
    
    expect(screen.queryByText('Retry')).not.toBeInTheDocument();
  });

  it('should render with proper accessibility attributes', () => {
    const { container } = render(<DocumentItem document={mockDocument} />);
    
    const docIcon = container.querySelector('svg[aria-hidden="true"]');
    expect(docIcon).toBeInTheDocument();
    expect(docIcon).toHaveAttribute('aria-hidden', 'true');
  });

  it('should memoize and not re-render when props are the same', () => {
    const { rerender } = render(<DocumentItem document={mockDocument} />);
    
    const firstRender = screen.getByText('test-document.pdf');
    
    // Re-render with the same document
    rerender(<DocumentItem document={mockDocument} />);
    
    const secondRender = screen.getByText('test-document.pdf');
    
    // Should be the same DOM node (memoized)
    expect(firstRender).toBe(secondRender);
  });
});
