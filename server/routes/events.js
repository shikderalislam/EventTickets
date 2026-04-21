import express from 'express';
import { getAllEvents, getEventById, createEvent, updateEvent, deleteEvent } from '../controllers/eventsController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { eventSchema } from '../utils/validation.js';

const router = express.Router();

const validateEvent = (req, res, next) => {
  try {
    req.body = eventSchema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.errors[0]?.message || 'Validation error',
    });
  }
};

router.get('/', getAllEvents);
router.get('/:id', getEventById);
router.post('/', authMiddleware, roleMiddleware('Admin'), validateEvent, createEvent);
router.put('/:id', authMiddleware, roleMiddleware('Admin'), validateEvent, updateEvent);
router.delete('/:id', authMiddleware, roleMiddleware('Admin'), deleteEvent);

export default router;
