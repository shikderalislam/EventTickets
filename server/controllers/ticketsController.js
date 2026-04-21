import TicketType from '../models/TicketType.js';
import { AppError } from '../utils/errorHandler.js';

export const getTicketTypes = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const tickets = await TicketType.find({ eventId, isActive: true });

    res.json({
      success: true,
      data: tickets,
    });
  } catch (error) {
    next(error);
  }
};

export const createTicketType = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const ticketType = await TicketType.create({
      ...req.body,
      eventId,
    });

    res.status(201).json({
      success: true,
      message: 'Ticket type created',
      data: ticketType,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTicketType = async (req, res, next) => {
  try {
    const { eventId, ticketId } = req.params;
    const ticket = await TicketType.findByIdAndUpdate(ticketId, req.body, { new: true });

    if (!ticket) {
      throw new AppError('Ticket type not found', 404);
    }

    res.json({
      success: true,
      message: 'Ticket type updated',
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTicketType = async (req, res, next) => {
  try {
    const { eventId, ticketId } = req.params;
    const ticket = await TicketType.findByIdAndDelete(ticketId);

    if (!ticket) {
      throw new AppError('Ticket type not found', 404);
    }

    res.json({
      success: true,
      message: 'Ticket type deleted',
    });
  } catch (error) {
    next(error);
  }
};
