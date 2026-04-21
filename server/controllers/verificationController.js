import Booking from '../models/Booking.js';
import { AppError } from '../utils/errorHandler.js';

export const verifyTicket = async (req, res, next) => {
  try {
    const { ticketId } = req.body;

    const booking = await Booking.findOne({ ticketId })
      .populate('eventId', 'title')
      .populate('ticketTypeId', 'name price');

    if (!booking) {
      return res.json({
        success: true,
        data: {
          status: 'INVALID',
          message: 'Ticket not found',
        },
      });
    }

    if (booking.checkedIn) {
      return res.json({
        success: true,
        data: {
          status: 'ALREADY_USED',
          message: 'Ticket already checked in',
          booking,
        },
      });
    }

    res.json({
      success: true,
      data: {
        status: 'VALID',
        message: 'Ticket is valid',
        booking,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const checkInTicket = async (req, res, next) => {
  try {
    const { ticketId } = req.body;

    const booking = await Booking.findOne({ ticketId });

    if (!booking) {
      throw new AppError('Ticket not found', 404);
    }

    if (booking.checkedIn) {
      throw new AppError('Ticket already checked in', 400);
    }

    booking.checkedIn = true;
    booking.checkedInAt = new Date();
    await booking.save();

    res.json({
      success: true,
      message: 'Ticket checked in successfully',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};
