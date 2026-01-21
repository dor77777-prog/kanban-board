import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt';
import prisma from '../config/database';

export async function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      res.status(401).json({ error: 'אין טוקן גישה' }); // No access token
      return;
    }

    const payload = verifyAccessToken(token);

    if (!payload) {
      res.status(403).json({ error: 'טוקן לא תקף' }); // Invalid token
      return;
    }

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      include: {
        department: true,
        organization: true,
      },
    });

    if (!user || !user.isActive) {
      res.status(403).json({ error: 'משתמש לא פעיל' }); // User not active
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: 'שגיאת שרת פנימית' }); // Internal server error
  }
}
