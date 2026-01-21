import { Request, Response } from 'express';
import prisma from '../config/database';

export async function createCard(req: Request, res: Response): Promise<void> {
  try {
    const { title, titleHe, description, priority, columnId, boardId, assigneeId, dueDate, tags } = req.body;
    const user = req.user!;

    // Get the highest order in the column
    const highestOrder = await prisma.card.findFirst({
      where: { columnId },
      orderBy: { order: 'desc' },
      select: { order: true },
    });

    const newOrder = (highestOrder?.order ?? -1) + 1;

    const card = await prisma.card.create({
      data: {
        title,
        titleHe,
        description,
        priority: priority || 'MEDIUM',
        columnId,
        boardId,
        assigneeId: assigneeId || null,
        createdById: user.id,
        dueDate: dueDate ? new Date(dueDate) : null,
        tags: tags || null,
        order: newOrder,
      },
      include: {
        assignee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Create activity
    await prisma.activity.create({
      data: {
        action: 'CARD_CREATED',
        description: `${user.firstName} ${user.lastName} יצר/ה את הכרטיס "${titleHe}"`,
        userId: user.id,
        cardId: card.id,
      },
    });

    // Create notification for assignee if different from creator
    if (assigneeId && assigneeId !== user.id) {
      await prisma.notification.create({
        data: {
          title: 'משימה חדשה',
          titleHe: 'משימה חדשה',
          message: `הוקצתה לך משימה: ${titleHe}`,
          messageHe: `הוקצתה לך משימה: ${titleHe}`,
          type: 'TASK_ASSIGNED',
          userId: assigneeId,
          relatedCardId: card.id,
        },
      });
    }

    res.status(201).json(card);
  } catch (error) {
    console.error('Create card error:', error);
    res.status(500).json({ error: 'שגיאה ביצירת כרטיס' });
  }
}

export async function getCard(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    const card = await prisma.card.findUnique({
      where: { id },
      include: {
        assignee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
            email: true,
          },
        },
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        board: {
          select: {
            id: true,
            title: true,
            titleHe: true,
            department: true,
          },
        },
        column: true,
        comments: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        checklists: {
          include: {
            items: {
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
        },
        attachments: {
          include: {
            asset: true,
          },
        },
        activities: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
      },
    });

    if (!card) {
      res.status(404).json({ error: 'כרטיס לא נמצא' });
      return;
    }

    res.json(card);
  } catch (error) {
    console.error('Get card error:', error);
    res.status(500).json({ error: 'שגיאה בקבלת כרטיס' });
  }
}

export async function updateCard(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { title, titleHe, description, priority, assigneeId, dueDate, tags } = req.body;
    const user = req.user!;

    const card = await prisma.card.update({
      where: { id },
      data: {
        title,
        titleHe,
        description,
        priority,
        assigneeId: assigneeId || null,
        dueDate: dueDate ? new Date(dueDate) : null,
        tags: tags || null,
      },
      include: {
        assignee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    // Create activity
    await prisma.activity.create({
      data: {
        action: 'CARD_UPDATED',
        description: `${user.firstName} ${user.lastName} עדכן/נה את הכרטיס`,
        userId: user.id,
        cardId: card.id,
      },
    });

    res.json(card);
  } catch (error) {
    console.error('Update card error:', error);
    res.status(500).json({ error: 'שגיאה בעדכון כרטיס' });
  }
}

export async function moveCard(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { columnId, order } = req.body;
    const user = req.user!;

    const card = await prisma.card.findUnique({ where: { id } });

    if (!card) {
      res.status(404).json({ error: 'כרטיס לא נמצא' });
      return;
    }

    const oldColumnId = card.columnId;

    // Update cards in old column
    if (oldColumnId !== columnId) {
      await prisma.card.updateMany({
        where: {
          columnId: oldColumnId,
          order: { gt: card.order },
        },
        data: {
          order: { decrement: 1 },
        },
      });
    }

    // Update cards in new column
    await prisma.card.updateMany({
      where: {
        columnId,
        order: { gte: order },
        id: { not: id },
      },
      data: {
        order: { increment: 1 },
      },
    });

    // Update the card
    const updated = await prisma.card.update({
      where: { id },
      data: {
        columnId,
        order,
      },
      include: {
        column: true,
      },
    });

    // Create activity
    await prisma.activity.create({
      data: {
        action: 'CARD_MOVED',
        description: `${user.firstName} ${user.lastName} העביר/ה את הכרטיס ל-${updated.column.titleHe}`,
        userId: user.id,
        cardId: card.id,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error('Move card error:', error);
    res.status(500).json({ error: 'שגיאה בהעברת כרטיס' });
  }
}

export async function deleteCard(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    await prisma.card.delete({ where: { id } });

    res.json({ message: 'כרטיס נמחק בהצלחה' });
  } catch (error) {
    console.error('Delete card error:', error);
    res.status(500).json({ error: 'שגיאה במחיקת כרטיס' });
  }
}

export async function addComment(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const user = req.user!;

    const comment = await prisma.comment.create({
      data: {
        content,
        cardId: id,
        userId: user.id,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    // Create activity
    await prisma.activity.create({
      data: {
        action: 'COMMENT_ADDED',
        description: `${user.firstName} ${user.lastName} הוסיף/ה תגובה`,
        userId: user.id,
        cardId: id,
      },
    });

    res.status(201).json(comment);
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ error: 'שגיאה בהוספת תגובה' });
  }
}
