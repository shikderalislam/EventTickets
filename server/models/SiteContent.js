import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema(
  {
    section: {
      type: String,
      enum: ['hero', 'about', 'experience', 'highlights', 'sponsors', 'faq', 'gallery'],
      unique: true,
      required: true,
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

export default mongoose.model('SiteContent', siteContentSchema);
