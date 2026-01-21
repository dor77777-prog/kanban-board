import { Router } from 'express';
import authRoutes from './auth.routes';
import boardsRoutes from './boards.routes';
import cardsRoutes from './cards.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/boards', boardsRoutes);
router.use('/cards', cardsRoutes);

export default router;
