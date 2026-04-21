import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    buyerName: {
      type: String,
      required: true,
    },
    buyerEmail: {
      type: String,
      required: true,
    },
    buyerPhone: String,
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    ticketTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TicketType',
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    ticketId: {
      type: String,
      unique: true,
      required: true,
    },
    qrCode: String,
    pdfUrl: String,
    paymentType: {
      type: String,
      enum: ['full', 'instalment'],
      default: 'full',
    },
    instalmentPlan: {
      months: Number,
      amountPerMonth: Number,
      paidInstalments: {
        type: Number,
        default: 0,
      },
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'refunded'],
      default: 'pending',
    },
    checkedIn: {
      type: Boolean,
      default: false,
    },
    checkedInAt: Date,
    totalAmount: {
      type: Number,
      required: true,
    },
    referralCode: String,
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
