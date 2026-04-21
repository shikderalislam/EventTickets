import express from 'express';
import { getContent, updateContent } from '../controllers/cmsController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/:section', getContent);
router.put('/:section', authMiddleware, roleMiddleware('Admin'), updateContent);

export default router;
