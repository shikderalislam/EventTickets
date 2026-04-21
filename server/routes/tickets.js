import express from 'express';
import { getTicketTypes, createTicketType, updateTicketType, deleteTicketType } from '../controllers/ticketsController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { ticketTypeSchema } from '../utils/validation.js';

const router = express.Router();

const validateTicketType = (req, res, next) => {
  try {
    req.body = ticketTypeSchema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.errors[0]?.message || 'Validation error',
    });
  }
};

router.get('/:eventId', getTicketTypes);
router.post('/:eventId', authMiddleware, roleMiddleware('Admin'), validateTicketType, createTicketType);
router.put('/:eventId/:ticketId', authMiddleware, roleMiddleware('Admin'), updateTicketType);
router.delete('/:eventId/:ticketId', authMiddleware, roleMiddleware('Admin'), deleteTicketType);

export default router;
