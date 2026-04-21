import express from 'express';
import { verifyTicket, checkInTicket } from '../controllers/verificationController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/check-ticket', verifyTicket);
router.post('/check-in', authMiddleware, roleMiddleware('Admin', 'Staff'), checkInTicket);

export default router;
