import { Role, User } from '@prisma/client';

export enum Permission {
  // Organization
  ORG_MANAGE = 'org:manage',

  // Departments
  DEPT_CREATE = 'dept:create',
  DEPT_MANAGE_ALL = 'dept:manage:all',
  DEPT_MANAGE_OWN = 'dept:manage:own',
  DEPT_VIEW_ALL = 'dept:view:all',
  DEPT_VIEW_OWN = 'dept:view:own',

  // Users
  USER_MANAGE_ALL = 'user:manage:all',
  USER_MANAGE_DEPT = 'user:manage:dept',
  USER_VIEW_ALL = 'user:view:all',
  USER_VIEW_DEPT = 'user:view:dept',

  // Boards
  BOARD_CREATE = 'board:create',
  BOARD_MANAGE_ALL = 'board:manage:all',
  BOARD_MANAGE_DEPT = 'board:manage:dept',
  BOARD_VIEW_ALL = 'board:view:all',
  BOARD_VIEW_DEPT = 'board:view:dept',

  // Cards
  CARD_CREATE = 'card:create',
  CARD_MANAGE_ALL = 'card:manage:all',
  CARD_MANAGE_ASSIGNED = 'card:manage:assigned',
  CARD_VIEW_ALL = 'card:view:all',
  CARD_VIEW_DEPT = 'card:view:dept',

  // Assets
  ASSET_UPLOAD = 'asset:upload',
  ASSET_MANAGE_ALL = 'asset:manage:all',
  ASSET_VIEW_ALL = 'asset:view:all',
}

export const rolePermissions: Record<Role, Permission[]> = {
  SUPER_ADMIN: [
    Permission.ORG_MANAGE,
    Permission.DEPT_CREATE,
    Permission.DEPT_MANAGE_ALL,
    Permission.DEPT_VIEW_ALL,
    Permission.USER_MANAGE_ALL,
    Permission.USER_VIEW_ALL,
    Permission.BOARD_CREATE,
    Permission.BOARD_MANAGE_ALL,
    Permission.BOARD_VIEW_ALL,
    Permission.CARD_CREATE,
    Permission.CARD_MANAGE_ALL,
    Permission.CARD_VIEW_ALL,
    Permission.ASSET_UPLOAD,
    Permission.ASSET_MANAGE_ALL,
    Permission.ASSET_VIEW_ALL,
  ],
  DEPARTMENT_MANAGER: [
    Permission.DEPT_MANAGE_OWN,
    Permission.DEPT_VIEW_OWN,
    Permission.USER_MANAGE_DEPT,
    Permission.USER_VIEW_DEPT,
    Permission.BOARD_CREATE,
    Permission.BOARD_MANAGE_DEPT,
    Permission.BOARD_VIEW_DEPT,
    Permission.CARD_CREATE,
    Permission.CARD_MANAGE_ALL,
    Permission.CARD_VIEW_DEPT,
    Permission.ASSET_UPLOAD,
    Permission.ASSET_VIEW_ALL,
  ],
  EMPLOYEE: [
    Permission.DEPT_VIEW_OWN,
    Permission.USER_VIEW_DEPT,
    Permission.BOARD_VIEW_DEPT,
    Permission.CARD_CREATE,
    Permission.CARD_MANAGE_ASSIGNED,
    Permission.CARD_VIEW_DEPT,
    Permission.ASSET_UPLOAD,
    Permission.ASSET_VIEW_ALL,
  ],
};

export function hasPermission(user: User, permission: Permission): boolean {
  const permissions = rolePermissions[user.role];
  return permissions.includes(permission);
}

export function canAccessDepartment(user: User, departmentId: string): boolean {
  if (user.role === 'SUPER_ADMIN') return true;
  return user.departmentId === departmentId;
}
