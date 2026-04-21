import express from 'express';
import { createBooking, getBooking, getAllBookings, updateBooking } from '../controllers/bookingsController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { bookingSchema } from '../utils/validation.js';

const router = express.Router();

const validateBooking = (req, res, next) => {
  try {
    req.body = bookingSchema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.errors[0]?.message || 'Validation error',
    });
  }
};

router.post('/', validateBooking, createBooking);
router.get('/:id', getBooking);
router.get('/', authMiddleware, roleMiddleware('Admin', 'Staff'), getAllBookings);
router.put('/:id', authMiddleware, roleMiddleware('Admin'), updateBooking);

export default router;
