import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

export const eventSchema = z.object({
  title: z.string().min(1, 'Event title is required'),
  description: z.string().min(1, 'Description is required'),
  date: z.string().datetime('Invalid date format'),
  time: z.string().optional().default('00:00'),
  venue: z.string().min(1, 'Venue is required'),
  organizer: z.string().optional().default('AfroVistaUK'),
  speaker: z.string().optional().default(''),
  bannerImage: z.string().optional(),
  videoUrl: z.string().optional(),
  countdownDate: z.string().datetime().optional(),
  showOrganizer: z.boolean().optional().default(true),
  showVenue: z.boolean().optional().default(true),
  showTime: z.boolean().optional().default(true),
  showSpeaker: z.boolean().optional().default(false),
});

export const ticketTypeSchema = z.object({
  name: z.string().min(1, 'Ticket name is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive'),
  totalQty: z.number().int().positive('Quantity must be positive'),
});

export const bookingSchema = z.object({
  buyerName: z.string().min(1, 'Buyer name is required'),
  buyerEmail: z.string().email('Invalid email'),
  buyerPhone: z.string().optional(),
  quantity: z.number().int().positive('Quantity must be positive'),
  eventId: z.string().min(1, 'Event ID is required'),
  ticketTypeId: z.string().min(1, 'Ticket type ID is required'),
  paymentType: z.enum(['full', 'instalment']).default('full'),
  instalmentMonths: z.number().optional(),
  referralCode: z.string().optional(),
});
