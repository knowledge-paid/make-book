import { useState } from 'react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface LoginGateProps {
  chapter: string;
  onLoginSuccess?: () => void;
}

export function LoginGate({ chapter, onLoginSuccess }: LoginGateProps) {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    window.location.href = '/api/auth/signin/google';
  };

  const handleEmailLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    try {
      const res = await fetch('/api/auth/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        alert('Check your email for the login link!');
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-gate">
      <div className="gate-content">
        <div className="gate-icon">🔓</div>
        <h2>Continue Reading for Free</h2>
        <p>
          Sign in to access <strong>{chapter}</strong> and continue reading this chapter.
        </p>

        <div className="gate-actions">
          <Button onClick={handleGoogleLogin} disabled={isLoading}>
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>

          <div className="divider">
            <span>or</span>
          </div>

          <form onSubmit={handleEmailLogin} className="email-form">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="email-input"
            />
            <Button type="submit" variant="outline" disabled={isLoading}>
              Get Login Link
            </Button>
          </form>
        </div>

        <p className="gate-note">
          Free login. No credit card required. Continue reading for free after sign in.
        </p>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="modal-content">
          <h2>Sign in to Continue</h2>
          <p>Access this chapter and more by signing in for free.</p>

          <Button onClick={handleGoogleLogin} disabled={isLoading}>
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Sign in with Google
          </Button>
        </div>
      </Modal>

      <style>{`
        .login-gate {
          margin: 3rem 0;
          padding: 2rem;
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05));
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 1rem;
          text-align: center;
        }

        .gate-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .gate-content h2 {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0 0 0.75rem;
          color: white;
        }

        .gate-content p {
          color: #a1a1a1;
          margin: 0 0 1.5rem;
        }

        .gate-content strong {
          color: #22c55e;
        }

        .gate-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 300px;
          margin: 0 auto;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #666;
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #2a2a2a;
        }

        .email-form {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .email-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: #1a1a1a;
          border: 1px solid #2a2a2a;
          border-radius: 0.5rem;
          color: white;
          font-size: 1rem;
        }

        .email-input:focus {
          outline: none;
          border-color: #22c55e;
        }

        .gate-note {
          font-size: 0.875rem;
          margin-top: 1.5rem !important;
        }

        .modal-content {
          text-align: center;
        }

        .modal-content h2 {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0 0 0.5rem;
          color: white;
        }

        .modal-content p {
          color: #a1a1a1;
          margin: 0 0 1.5rem;
        }
      `}</style>
    </div>
  );
}
