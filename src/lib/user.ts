import type { UserRole } from './constants';
import { USER_ROLES } from './constants';

/**
 * Get user role from a Better Auth user object (populated by middleware)
 * Returns 'free' if no user exists or on error
 */
export function getUserRoleFromUser(user: any): UserRole {
  try {
    if (user) {
      // Check if user has paid status
      const userRole = user.role;
      if (userRole === USER_ROLES.PAID) return USER_ROLES.PAID;
      if (userRole === USER_ROLES.LOGGED_IN) return USER_ROLES.LOGGED_IN;
      // Default logged_in users have basic access
      return USER_ROLES.LOGGED_IN;
    }
  } catch (e) {
    console.error('Failed to get user role:', e);
  }
  return USER_ROLES.FREE;
}
