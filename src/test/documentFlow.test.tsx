import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';
import { useDocumentStore } from '../shared/store';

// Mock react-hot-toast to avoid console warnings
vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
  Toaster: () => null,
}));

// Mock react-dropzone to make file uploads easier to test
vi.mock('react-dropzone', () => ({
  useDropzone: ({ onDrop }: { onDrop: (files: File[]) => void }) => ({
    getRootProps: () => ({
      onClick: () => {
        // Simulate file drop
        const file = new File(['test content'], 'test.pdf', { type: 'application/pdf' });
        onDrop([file]);
      },
    }),
    getInputProps: () => ({}),
    isDragActive: false,
    isDragReject: false,
  }),
}));

describe('Document Flow Integration Tests', () => {
  beforeEach(() => {
    // Reset store before each test
    useDocumentStore.setState({ documents: [] });
  });

  it('should complete full document upload and signature flow', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Step 1: Verify initial state - no documents
    expect(screen.getByText('No documents yet')).toBeInTheDocument();
    expect(screen.getByText('Upload your first document to get started')).toBeInTheDocument();

    // Step 2: Upload a document by clicking the upload zone
    const uploadZone = screen.getByRole('button', { name: /upload documents/i });
    await user.click(uploadZone);

    // Step 3: Verify document appears in uploaded state
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /documents \(1\)/i })).toBeInTheDocument();
      expect(screen.getByText('Uploaded')).toBeInTheDocument();
    });

    // Step 4: Add signer email
    const emailInput = screen.getByPlaceholderText('Signer 1 email');
    await user.type(emailInput, 'signer@example.com');

    // Step 5: Submit the form
    const sendButton = screen.getByRole('button', { name: /submit signers/i });
    await user.click(sendButton);

    // Step 6: Verify document status changed to Pending
    await waitFor(() => {
      expect(screen.getByText('Pending')).toBeInTheDocument();
    });

    // Step 7: Verify signer email is displayed
    expect(screen.getByText('signer@example.com')).toBeInTheDocument();
  });

  it('should handle multiple document uploads in batch', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Upload first document
    const uploadZone = screen.getByRole('button', { name: /upload documents/i });
    await user.click(uploadZone);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /documents \(1\)/i })).toBeInTheDocument();
    });

    // Upload second document
    await user.click(uploadZone);

    // Should show batch notification
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /documents \(2\)/i })).toBeInTheDocument();
      // Verify notification banner is present
      expect(screen.getByText(/Please add signer emails below.*2 uploaded documents/i)).toBeInTheDocument();
    });

    // Add signer to all documents
    const emailInput = screen.getByPlaceholderText('Signer 1 email');
    await user.type(emailInput, 'batch@example.com');

    const sendButton = screen.getByRole('button', { name: /submit signers/i });
    await user.click(sendButton);

    // Both documents should go to Pending
    await waitFor(() => {
      const pendingBadges = screen.getAllByText('Pending');
      expect(pendingBadges).toHaveLength(2);
    });
  });

  it('should validate email format before submission', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Upload a document
    const uploadZone = screen.getByRole('button', { name: /upload documents/i });
    await user.click(uploadZone);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /documents \(1\)/i })).toBeInTheDocument();
    });

    // Try to submit with invalid email
    const emailInput = screen.getByPlaceholderText('Signer 1 email');
    await user.type(emailInput, 'invalid-email');

    const sendButton = screen.getByRole('button', { name: /submit signers/i });
    await user.click(sendButton);

    // Form submission should fail and document should still be in Uploaded state
    await waitFor(() => {
      expect(screen.getByText('Uploaded')).toBeInTheDocument();
      // Verify we're still on the same page (email input still present)
      expect(screen.getByPlaceholderText('Signer 1 email')).toBeInTheDocument();
    });
  });

  it('should allow adding multiple signers', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Upload a document
    const uploadZone = screen.getByRole('button', { name: /upload documents/i });
    await user.click(uploadZone);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /documents \(1\)/i })).toBeInTheDocument();
    });

    // Add first signer
    const firstEmailInput = screen.getByPlaceholderText('Signer 1 email');
    await user.type(firstEmailInput, 'first@example.com');

    // Click add button to add another email field
    const addButton = screen.getByRole('button', { name: /add.*email/i });
    await user.click(addButton);

    // Add second signer
    const emailInputs = screen.getAllByPlaceholderText(/Signer \d+ email/);
    await user.type(emailInputs[1], 'second@example.com');

    // Submit
    const sendButton = screen.getByRole('button', { name: /submit signers/i });
    await user.click(sendButton);

    // Both emails should be displayed
    await waitFor(() => {
      expect(screen.getByText('first@example.com')).toBeInTheDocument();
      expect(screen.getByText('second@example.com')).toBeInTheDocument();
    });
  });

  it('should show retry button for declined documents', async () => {
    const user = userEvent.setup();
    
    // Pre-populate store with a declined document
    useDocumentStore.setState({
      documents: [
        {
          id: '1',
          name: 'declined.pdf',
          size: 1000,
          type: 'application/pdf',
          uploadedAt: new Date(),
          status: 'Declined',
          signerEmails: ['test@example.com'],
        },
      ],
    });

    render(<App />);

    // Should show declined badge and retry button
    expect(screen.getByText('Declined')).toBeInTheDocument();
    expect(screen.getByText('Retry')).toBeInTheDocument();

    // Click retry
    const retryButton = screen.getByRole('button', { name: /retry/i });
    await user.click(retryButton);

    // Document should go back to Pending
    await waitFor(() => {
      expect(screen.getByText('Pending')).toBeInTheDocument();
      expect(screen.queryByText('Retry')).not.toBeInTheDocument();
    });
  });
});

