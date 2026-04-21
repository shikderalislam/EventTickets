import Booking from '../models/Booking.js';
import TicketType from '../models/TicketType.js';
import { generateTicketId, generateQRCode } from '../services/ticketService.js';
import { sendTicketEmail } from '../services/emailService.js';
import { AppError } from '../utils/errorHandler.js';

export const createBooking = async (req, res, next) => {
  try {
    const { buyerName, buyerEmail, buyerPhone, eventId, ticketTypeId, quantity, paymentType, instalmentMonths, referralCode } = req.body;

    const ticketType = await TicketType.findById(ticketTypeId);
    if (!ticketType || ticketType.remaining < quantity) {
      throw new AppError('Not enough tickets available', 400);
    }

    const ticketId = generateTicketId();
    const qrCode = await generateQRCode(ticketId);
    const totalAmount = ticketType.price * quantity;

    const booking = await Booking.create({
      buyerName,
      buyerEmail,
      buyerPhone,
      eventId,
      ticketTypeId,
      quantity,
      ticketId,
      qrCode,
      paymentType,
      instalmentPlan: paymentType === 'instalment' ? {
        months: instalmentMonths || 3,
        amountPerMonth: totalAmount / (instalmentMonths || 3),
      } : undefined,
      totalAmount,
      referralCode,
      status: 'confirmed',
    });

    // Update sold quantity
    await TicketType.findByIdAndUpdate(ticketTypeId, { $inc: { soldQty: quantity } });

    // Send email confirmation
    await sendTicketEmail(buyerEmail, { ticketId, buyerName, totalAmount });

    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id)
      .populate('eventId')
      .populate('ticketTypeId');

    if (!booking) {
      throw new AppError('Booking not found', 404);
    }

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('eventId', 'title')
      .populate('ticketTypeId', 'name')
      .limit(50);

    res.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndUpdate(id, req.body, { new: true });

    if (!booking) {
      throw new AppError('Booking not found', 404);
    }

    res.json({
      success: true,
      message: 'Booking updated',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};
