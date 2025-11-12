import { Button } from '../../shared/components';
import { useSignerEmailInput, type SignerEmailInputProps } from './SignerEmailInput.controller';

export const SignerEmailInput = ({ documentIds }: SignerEmailInputProps) => {
  const {
    emails,
    errors,
    handleEmailChange,
    handleAddEmail,
    handleRemoveEmail,
    handleSubmit,
  } = useSignerEmailInput({ documentIds });

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
        Add Signer Emails
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        {emails.map((email, index) => (
          <div key={index} className="flex gap-2">
            <div className="flex-1 min-w-0">
              <input
                type="email"
                value={email}
                onChange={(e) => handleEmailChange(index, e.target.value)}
                placeholder={`Signer ${index + 1} email`}
                className="w-full px-3 py-2 sm:px-4 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                aria-label={`Signer ${index + 1} email address`}
                aria-invalid={!!errors[index]}
                aria-describedby={errors[index] ? `email-error-${index}` : undefined}
              />
              {errors[index] && (
                <p 
                  id={`email-error-${index}`}
                  className="text-red-600 text-xs sm:text-sm mt-1"
                  role="alert"
                >
                  {errors[index]}
                </p>
              )}
            </div>
            {emails.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveEmail(index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                aria-label={`Remove signer ${index + 1}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            )}
          </div>
        ))}

        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleAddEmail}
            className="w-full sm:flex-1"
          >
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add Another Email
            </span>
          </Button>
          <Button type="submit" className="w-full sm:flex-1">
            Submit Signers
          </Button>
        </div>
      </form>
    </div>
  );
};

