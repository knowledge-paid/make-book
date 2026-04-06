import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { testimonials } from '../../lib/testimonials';
import { BOOK_PRICE_DISPLAY, MODAL_DELAY_MS } from '../../lib/constants';

interface PaywallGateProps {
  chapter: string;
}

export function PaywallGate({ chapter }: PaywallGateProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsModalOpen(true), MODAL_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const handlePurchase = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: 'price_monthly' }),
      });
      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="paywall-gate">
      <div className="paywall-fade" />

      <div className="paywall-content">
        <div className="paywall-badge">🔒 Premium Content</div>

        <h2>Unlock Full Access</h2>

        <p>
          This chapter is part of the premium content. Get unlimited access to all chapters,
          including Monetize, Automate, and Exit strategies.
        </p>

        <div className="paywall-features">
          <div className="feature">
            <span className="feature-icon">∞</span>
            <span>Lifetime access</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📚</span>
            <span>All chapters</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🔄</span>
            <span>Free updates</span>
          </div>
          <div className="feature">
            <span className="feature-icon">💎</span>
            <span>Premium insights</span>
          </div>
        </div>

        <div className="paywall-pricing">
          <div className="price">
            <span className="price-amount">{BOOK_PRICE_DISPLAY}</span>
            <span className="price-period">one-time</span>
          </div>
          <p className="price-note">Lifetime access. No subscription.</p>
        </div>

        <Button onClick={handlePurchase} disabled={isLoading} size="lg">
          {isLoading ? 'Processing...' : 'Get Lifetime Access'}
        </Button>

        <p className="paywall-guarantee">
          30-day money-back guarantee. No questions asked.
        </p>

        <div className="testimonials">
          <h3 className="testimonials-title">What Makers Are Saying</h3>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial">
                <p className="quote">"{t.quote}"</p>
                <div className="author">
                  <div className="avatar">{t.avatar}</div>
                  <div className="info">
                    <span className="name">{t.author}</span>
                    <span className="role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="modal-content">
          <div className="modal-badge">💡 Foundational Knowledge</div>

          <h2>Unlock This Chapter</h2>

          <p>
            Get access to <strong>{chapter}</strong> and all premium content
            including the complete Monetize, Automate, and Exit chapters.
          </p>

          <div className="modal-features">
            <div className="feature-item">
              <span>✓</span> Lifetime access
            </div>
            <div className="feature-item">
              <span>✓</span> All future updates
            </div>
            <div className="feature-item">
              <span>✓</span> Permanent PDF backup
            </div>
          </div>

          <div className="modal-price">
            <span className="price-amount">{BOOK_PRICE_DISPLAY}</span>
            <span className="price-period">one-time payment</span>
          </div>

          <Button onClick={handlePurchase} disabled={isLoading} size="lg">
            {isLoading ? 'Processing...' : 'Buy Now'}
          </Button>

          <p className="modal-guarantee">30-day money-back guarantee</p>
        </div>
      </Modal>

      <style>{`
        .paywall-gate {
          position: relative;
          margin-top: 4rem;
        }

        .paywall-fade {
          position: absolute;
          top: -100px;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to bottom, transparent, var(--color-bg));
          pointer-events: none;
        }

        .paywall-content {
          padding: 3rem 2rem;
          background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05));
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 1rem;
          text-align: center;
        }

        .paywall-badge {
          display: inline-block;
          padding: 0.375rem 0.75rem;
          background: rgba(239, 68, 68, 0.2);
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
          color: #ef4444;
          margin-bottom: 1rem;
        }

        .paywall-content h2 {
          font-size: 2rem;
          font-weight: 700;
          margin: 0 0 1rem;
          color: white;
        }

        .paywall-content > p {
          color: #a1a1a1;
          max-width: 500px;
          margin: 0 auto 2rem;
          line-height: 1.6;
        }

        .paywall-features {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          max-width: 400px;
          margin: 0 auto 2rem;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 0.5rem;
          font-size: 0.875rem;
        }

        .feature-icon {
          font-size: 1.25rem;
        }

        .paywall-pricing {
          margin-bottom: 1.5rem;
        }

        .price {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.5rem;
        }

        .price-amount {
          font-size: 3rem;
          font-weight: 700;
          color: white;
        }

        .price-period {
          font-size: 1rem;
          color: #666;
        }

        .price-note {
          font-size: 0.875rem;
          color: #666;
          margin-top: 0.25rem !important;
        }

        .paywall-guarantee {
          font-size: 0.875rem;
          color: #666;
          margin-top: 1rem !important;
        }

        .testimonials {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid var(--color-border);
        }

        .testimonials-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin: 0 0 1.5rem;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
          text-align: left;
        }

        .testimonial {
          padding: 1.25rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
        }

        .quote {
          font-size: 0.9375rem;
          line-height: 1.6;
          color: var(--color-text);
          margin: 0 0 1rem;
          font-style: italic;
        }

        .author {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--color-accent);
          color: black;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .info {
          display: flex;
          flex-direction: column;
        }

        .name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text);
        }

        .role {
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }

        .modal-content {
          text-align: center;
        }

        .modal-badge {
          display: inline-block;
          padding: 0.375rem 0.75rem;
          background: rgba(34, 197, 94, 0.2);
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
          color: #22c55e;
          margin-bottom: 1rem;
        }

        .modal-content h2 {
          font-size: 1.75rem;
          font-weight: 700;
          margin: 0 0 0.75rem;
          color: white;
        }

        .modal-content > p {
          color: #a1a1a1;
          margin: 0 0 1.5rem;
          line-height: 1.6;
        }

        .modal-content strong {
          color: #22c55e;
        }

        .modal-features {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          text-align: left;
          margin-bottom: 1.5rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #e5e5e5;
        }

        .feature-item span {
          color: #22c55e;
        }

        .modal-price {
          margin-bottom: 1.5rem;
        }

        .modal-guarantee {
          font-size: 0.875rem;
          color: #666;
          margin-top: 1rem !important;
        }
      `}</style>
    </div>
  );
}
