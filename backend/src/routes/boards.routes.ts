import { Router } from 'express';
import * as boardsController from '../controllers/boards.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { requirePermission } from '../middleware/rbac.middleware';
import { Permission } from '../utils/permissions';

const router = Router();

router.use(authenticateToken);

router.get('/', requirePermission(Permission.BOARD_VIEW_DEPT, Permission.BOARD_VIEW_ALL), boardsController.getBoards);
router.get('/:id', requirePermission(Permission.BOARD_VIEW_DEPT, Permission.BOARD_VIEW_ALL), boardsController.getBoard);
router.post('/', requirePermission(Permission.BOARD_CREATE), boardsController.createBoard);
router.put('/:id', requirePermission(Permission.BOARD_MANAGE_DEPT, Permission.BOARD_MANAGE_ALL), boardsController.updateBoard);
router.delete('/:id', requirePermission(Permission.BOARD_MANAGE_DEPT, Permission.BOARD_MANAGE_ALL), boardsController.deleteBoard);

export default router;
