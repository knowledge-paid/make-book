import { BOOK_PRICE_DISPLAY } from '../../lib/constants';

interface PricingDisplayProps {
  variant?: 'large' | 'modal';
  showPeriod?: boolean;
}

export function PricingDisplay({ variant = 'large', showPeriod = true }: PricingDisplayProps) {
  return (
    <div className="price">
      <span className="price-amount">{BOOK_PRICE_DISPLAY}</span>
      {showPeriod && (
        <span className="price-period">
          {variant === 'modal' ? 'one-time payment' : 'one-time'}
        </span>
      )}
    </div>
  );
}
