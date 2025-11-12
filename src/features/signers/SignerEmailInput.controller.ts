import { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import { useDocumentStore } from '../../shared/store';
import { validateEmail } from '../../shared/utils';

export interface SignerEmailInputProps {
  documentIds: string[];
}

export const useSignerEmailInput = ({ documentIds }: SignerEmailInputProps) => {
  const [emails, setEmails] = useState<string[]>(['']);
  const [errors, setErrors] = useState<string[]>([]);
  const addSignerEmails = useDocumentStore((state) => state.addSignerEmails);

  const handleEmailChange = useCallback((index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);

    const newErrors = [...errors];
    newErrors[index] = '';
    setErrors(newErrors);
  }, [emails, errors]);

  const handleAddEmail = useCallback(() => {
    setEmails([...emails, '']);
    setErrors([...errors, '']);
  }, [emails, errors]);

  const handleRemoveEmail = useCallback((index: number) => {
    if (emails.length > 1) {
      const newEmails = emails.filter((_, i) => i !== index);
      const newErrors = errors.filter((_, i) => i !== index);
      setEmails(newEmails);
      setErrors(newErrors);
    }
  }, [emails]);

  const handleSubmit = useCallback((e: FormEvent) => {
    e.preventDefault();

    const validationErrors: string[] = [];
    const filledEmails = emails.filter((email) => email.trim() !== '');

    if (filledEmails.length === 0) {
      validationErrors[0] = 'At least one email is required';
      setErrors(validationErrors);
      return;
    }

    filledEmails.forEach((email, index) => {
      if (!validateEmail(email.trim())) {
        validationErrors[index] = 'Invalid email format';
      }
    });

    if (validationErrors.some((error) => error)) {
      setErrors(validationErrors);
      return;
    }

    const trimmedEmails = filledEmails.map((email) => email.trim());
    documentIds.forEach((documentId) => {
      addSignerEmails(documentId, trimmedEmails);
    });

    setEmails(['']);
    setErrors([]);
  }, [emails, documentIds, addSignerEmails]);

  return {
    emails,
    errors,
    handleEmailChange,
    handleAddEmail,
    handleRemoveEmail,
    handleSubmit,
  };
};

