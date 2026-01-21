import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';
import { Permission, hasPermission } from '../utils/permissions';

export function requireRole(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'לא מאומת' }); // Not authenticated
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ error: 'אין הרשאה' }); // No permission
      return;
    }

    next();
  };
}

export function requirePermission(...permissions: Permission[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'לא מאומת' }); // Not authenticated
      return;
    }

    const userHasPermission = permissions.some((permission) =>
      hasPermission(req.user!, permission)
    );

    if (!userHasPermission) {
      res.status(403).json({ error: 'אין הרשאה לפעולה זו' }); // No permission for this action
      return;
    }

    next();
  };
}
