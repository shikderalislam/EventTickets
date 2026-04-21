import mongoose from 'mongoose';

const affiliateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    referralCode: {
      type: String,
      unique: true,
      required: true,
    },
    totalReferrals: {
      type: Number,
      default: 0,
    },
    totalEarnings: {
      type: Number,
      default: 0,
    },
    commission: {
      type: Number,
      default: 0.1,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Affiliate', affiliateSchema);
