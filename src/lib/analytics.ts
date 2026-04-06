import { BOOK_PRICE_USD } from './constants';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const analytics = {
  pageView: (chapter: string, url?: string) => {
    if (typeof window === 'undefined') return;

    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: chapter,
        page_location: url || window.location.href,
      });
    }

    if (window.fbq) {
      window.fbq('track', 'PageView', {
        content_name: chapter,
      });
    }
  },

  scrollDepth: (chapter: string, percent: number) => {
    if (typeof window === 'undefined') return;

    if (window.gtag) {
      window.gtag('event', 'scroll_depth', {
        chapter,
        percent,
      });
    }
  },

  paywallSeen: (chapter: string) => {
    if (typeof window === 'undefined') return;

    if (window.gtag) {
      window.gtag('event', 'paywall_seen', {
        chapter,
      });
    }

    if (window.fbq) {
      window.fbq('track', 'ViewContent', {
        content_name: chapter,
        content_category: 'paywall',
      });
    }
  },

  loginClick: (method: 'google' | 'email') => {
    if (typeof window === 'undefined') return;

    if (window.gtag) {
      window.gtag('event', 'login_click', {
        method,
      });
    }

    if (window.fbq) {
      window.fbq('track', 'Lead', {
        content_name: 'login',
        method,
      });
    }
  },

  purchaseStart: () => {
    if (typeof window === 'undefined') return;

    if (window.gtag) {
      window.gtag('event', 'begin_checkout', {
        currency: 'USD',
        value: BOOK_PRICE_USD,
      });
    }

    if (window.fbq) {
      window.fbq('track', 'InitiateCheckout');
    }
  },

  purchaseComplete: (amount: number = BOOK_PRICE_USD) => {
    if (typeof window === 'undefined') return;

    if (window.gtag) {
      window.gtag('event', 'purchase', {
        currency: 'USD',
        value: amount,
      });
    }

    if (window.fbq) {
      window.fbq('track', 'Purchase', {
        value: amount,
        currency: 'USD',
      });
    }
  },
};
