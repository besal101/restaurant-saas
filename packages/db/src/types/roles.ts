/**
 * User role types for platform-level access control
 */
export type UserRole =
  | "super_admin" // Platform administrator
  | "admin" // Restaurant owner/admin
  | "manager" // Restaurant manager
  | "server" // Server/waiter
  | "kitchen" // Kitchen staff/chef
  | "staff"; // General staff

/**
 * Restaurant-specific role types
 * These roles are scoped to a specific restaurant
 */
export type RestaurantRole =
  | "owner" // Restaurant owner
  | "manager" // Restaurant manager
  | "server" // Server/waiter
  | "kitchen" // Kitchen staff
  | "staff"; // General staff

/**
 * Role hierarchy for permission checking
 * Higher number = more permissions
 */
export const USER_ROLE_HIERARCHY: Record<UserRole, number> = {
  super_admin: 6,
  admin: 5,
  manager: 4,
  server: 3,
  kitchen: 3,
  staff: 1,
};

export const RESTAURANT_ROLE_HIERARCHY: Record<RestaurantRole, number> = {
  owner: 5,
  manager: 4,
  server: 3,
  kitchen: 3,
  staff: 1,
};

/**
 * Check if a role has permission based on hierarchy
 */
export function hasRolePermission(
  userRole: UserRole,
  requiredRole: UserRole
): boolean {
  return USER_ROLE_HIERARCHY[userRole] >= USER_ROLE_HIERARCHY[requiredRole];
}

/**
 * Check if a restaurant role has permission
 */
export function hasRestaurantRolePermission(
  userRole: RestaurantRole,
  requiredRole: RestaurantRole
): boolean {
  return (
    RESTAURANT_ROLE_HIERARCHY[userRole] >=
    RESTAURANT_ROLE_HIERARCHY[requiredRole]
  );
}
