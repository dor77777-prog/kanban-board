import { Request, Response } from 'express';
import prisma from '../config/database';
import { canAccessDepartment } from '../utils/permissions';

export async function getBoards(req: Request, res: Response): Promise<void> {
  try {
    const user = req.user!;
    const { departmentId } = req.query;

    const where: any = {};

    if (user.role === 'SUPER_ADMIN') {
      // Super admin sees all boards
      if (departmentId) {
        where.departmentId = departmentId as string;
      }
    } else if (user.role === 'DEPARTMENT_MANAGER') {
      // Department manager sees only their department's boards
      where.departmentId = user.departmentId;
    } else {
      // Employee sees only their department's boards
      where.departmentId = user.departmentId;
    }

    const boards = await prisma.board.findMany({
      where: { ...where, isArchived: false },
      include: {
        department: true,
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        _count: {
          select: {
            cards: true,
            columns: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(boards);
  } catch (error) {
    console.error('Get boards error:', error);
    res.status(500).json({ error: 'שגיאה בקבלת לוחות' });
  }
}

export async function getBoard(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const user = req.user!;

    const board = await prisma.board.findUnique({
      where: { id },
      include: {
        department: true,
        columns: {
          include: {
            cards: {
              include: {
                assignee: {
                  select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    avatar: true,
                  },
                },
                _count: {
                  select: {
                    comments: true,
                    attachments: true,
                    checklists: true,
                  },
                },
              },
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!board) {
      res.status(404).json({ error: 'לוח לא נמצא' });
      return;
    }

    // Check access
    if (user.role !== 'SUPER_ADMIN' && board.departmentId !== user.departmentId) {
      res.status(403).json({ error: 'אין הרשאה לגשת ללוח זה' });
      return;
    }

    res.json(board);
  } catch (error) {
    console.error('Get board error:', error);
    res.status(500).json({ error: 'שגיאה בקבלת לוח' });
  }
}

export async function createBoard(req: Request, res: Response): Promise<void> {
  try {
    const { title, titleHe, description, departmentId } = req.body;
    const user = req.user!;

    // Check if user can create board in this department
    if (user.role !== 'SUPER_ADMIN' && departmentId !== user.departmentId) {
      res.status(403).json({ error: 'אין הרשאה ליצור לוח במחלקה זו' });
      return;
    }

    const board = await prisma.board.create({
      data: {
        title,
        titleHe,
        description,
        departmentId,
        createdById: user.id,
      },
      include: {
        department: true,
      },
    });

    // Create default columns
    await prisma.column.createMany({
      data: [
        { title: 'To Do', titleHe: 'לעשות', order: 0, boardId: board.id, color: '#E5E7EB' },
        { title: 'In Progress', titleHe: 'בביצוע', order: 1, boardId: board.id, color: '#DBEAFE' },
        { title: 'Done', titleHe: 'הושלם', order: 2, boardId: board.id, color: '#D1FAE5' },
      ],
    });

    res.status(201).json(board);
  } catch (error) {
    console.error('Create board error:', error);
    res.status(500).json({ error: 'שגיאה ביצירת לוח' });
  }
}

export async function updateBoard(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { title, titleHe, description } = req.body;
    const user = req.user!;

    const board = await prisma.board.findUnique({ where: { id } });

    if (!board) {
      res.status(404).json({ error: 'לוח לא נמצא' });
      return;
    }

    // Check access
    if (user.role !== 'SUPER_ADMIN' && board.departmentId !== user.departmentId) {
      res.status(403).json({ error: 'אין הרשאה לעדכן לוח זה' });
      return;
    }

    const updated = await prisma.board.update({
      where: { id },
      data: { title, titleHe, description },
    });

    res.json(updated);
  } catch (error) {
    console.error('Update board error:', error);
    res.status(500).json({ error: 'שגיאה בעדכון לוח' });
  }
}

export async function deleteBoard(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const user = req.user!;

    const board = await prisma.board.findUnique({ where: { id } });

    if (!board) {
      res.status(404).json({ error: 'לוח לא נמצא' });
      return;
    }

    // Only super admin and department managers can delete boards
    if (user.role === 'EMPLOYEE') {
      res.status(403).json({ error: 'אין הרשאה למחוק לוח' });
      return;
    }

    if (user.role !== 'SUPER_ADMIN' && board.departmentId !== user.departmentId) {
      res.status(403).json({ error: 'אין הרשאה למחוק לוח זה' });
      return;
    }

    await prisma.board.delete({ where: { id } });

    res.json({ message: 'לוח נמחק בהצלחה' });
  } catch (error) {
    console.error('Delete board error:', error);
    res.status(500).json({ error: 'שגיאה במחיקת לוח' });
  }
}
