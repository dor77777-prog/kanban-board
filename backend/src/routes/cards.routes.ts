import { Router } from 'express';
import * as cardsController from '../controllers/cards.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { requirePermission } from '../middleware/rbac.middleware';
import { Permission } from '../utils/permissions';

const router = Router();

router.use(authenticateToken);

router.post('/', requirePermission(Permission.CARD_CREATE), cardsController.createCard);
router.get('/:id', requirePermission(Permission.CARD_VIEW_DEPT, Permission.CARD_VIEW_ALL), cardsController.getCard);
router.put('/:id', requirePermission(Permission.CARD_MANAGE_ASSIGNED, Permission.CARD_MANAGE_ALL), cardsController.updateCard);
router.patch('/:id/move', requirePermission(Permission.CARD_MANAGE_ASSIGNED, Permission.CARD_MANAGE_ALL), cardsController.moveCard);
router.delete('/:id', requirePermission(Permission.CARD_MANAGE_ALL), cardsController.deleteCard);
router.post('/:id/comments', requirePermission(Permission.CARD_VIEW_DEPT), cardsController.addComment);

export default router;
