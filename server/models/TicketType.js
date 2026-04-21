import mongoose from 'mongoose';

const ticketTypeSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Ticket type name is required'],
      trim: true,
    },
    description: String,
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    totalQty: {
      type: Number,
      required: [true, 'Total quantity is required'],
      min: 1,
    },
    soldQty: {
      type: Number,
      default: 0,
      min: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

ticketTypeSchema.virtual('remaining').get(function () {
  return this.totalQty - this.soldQty;
});

export default mongoose.model('TicketType', ticketTypeSchema);
