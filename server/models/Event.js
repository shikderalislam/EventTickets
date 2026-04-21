import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    time: {
      type: String,
      default: '00:00',
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
    },
    organizer: {
      type: String,
      default: 'AfroVistaUK',
    },
    speaker: {
      type: String,
      default: '',
    },
    bannerImage: {
      type: String,
      default: 'https://via.placeholder.com/1200x600?text=Event+Banner',
    },
    videoUrl: String,
    countdownDate: {
      type: Date,
      default: () => new Date(),
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // Field visibility settings
    showOrganizer: {
      type: Boolean,
      default: true,
    },
    showVenue: {
      type: Boolean,
      default: true,
    },
    showTime: {
      type: Boolean,
      default: true,
    },
    showSpeaker: {
      type: Boolean,
      default: false,
    },
    highlights: [
      {
        image: String,
        caption: String,
      },
    ],
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
    sponsors: [
      {
        name: String,
        logo: String,
        url: String,
        tier: {
          type: String,
          enum: ['Gold', 'Silver', 'Bronze'],
          default: 'Bronze',
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Event', eventSchema);
