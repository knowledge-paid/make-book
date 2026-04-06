import { USER_ROLES, type UserRole } from './constants';

export type { UserRole };

export function isLoggedIn(role?: UserRole): boolean {
  return role === USER_ROLES.LOGGED_IN || role === USER_ROLES.PAID;
}

export function isPaid(role?: UserRole): boolean {
  return role === USER_ROLES.PAID;
}

export function canAccess(role: UserRole | undefined, requiredLevel: UserRole): boolean {
  const levels: Record<UserRole, number> = {
    [USER_ROLES.FREE]: 0,
    [USER_ROLES.LOGGED_IN]: 1,
    [USER_ROLES.PAID]: 2,
  };

  return (levels[role || USER_ROLES.FREE] || 0) >= levels[requiredLevel];
}
