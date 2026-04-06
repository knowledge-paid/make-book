// Book pricing
export const BOOK_PRICE_USD = 29.99;
export const BOOK_PRICE_CENTS = 2999;
export const BOOK_PRICE_DISPLAY = '$29';

// UI constants
export const MODAL_DELAY_MS = 2000;
export const SCROLL_DEPTH_THRESHOLD = 10; // percent

// User roles
export const USER_ROLES = {
  FREE: 'free',
  LOGGED_IN: 'logged_in',
  PAID: 'paid',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

// Chapter IDs and titles
export const CHAPTER_TITLES: Record<string, string> = {
  foreword: 'Foreword',
  idea: 'Idea',
  build: 'Build',
  launch: 'Launch',
  grow: 'Grow',
  monetize: 'Monetize',
  automate: 'Automate',
  exit: 'Exit',
  epilogue: 'Epilogue',
};
