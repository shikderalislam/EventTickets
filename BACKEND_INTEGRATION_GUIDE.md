# Backend Integration Guide - User Dashboard & Affiliate System

## 🔌 API Endpoints to Implement

### Authentication Endpoints (Already Exist - Verify)
- ✅ `POST /api/auth/login` - Login admin or user
- ✅ `POST /api/auth/register` - Register new user
- ✅ `POST /api/auth/refresh-token` - Refresh JWT tokens

---

## 👤 User Affiliate Endpoints

### Get User Affiliate Status
```
GET /api/users/:userId/affiliate-status
Authorization: Bearer <token>

Response:
{
  "status": "not-applied" | "pending" | "approved" | "rejected",
  "affiliateId": "507f1f77bcf86cd799439011",
  "referralCode": "AFRV123456",
  "rejectionReason": null
}
```

### Apply for Affiliate Program
```
POST /api/users/:userId/affiliate/apply
Authorization: Bearer <token>

Body:
{
  "businessName": "Tech Events Pro",
  "websiteUrl": "https://techevents.com",
  "socialMedia": "@techpro",
  "marketingStrategy": "Social media marketing and email campaigns",
  "expectedMonthlyReferrals": "50-100"
}

Response:
{
  "affiliateId": "507f1f77bcf86cd799439011",
  "status": "pending",
  "message": "Application submitted for review"
}
```

### Get User Referral Data
```
GET /api/users/:userId/referrals
Authorization: Bearer <token>

Response:
{
  "referralCode": "AFRV123456",
  "referralLink": "https://afrovista.uk/?ref=AFRV123456",
  "totalReferrals": 5,
  "totalEarnings": 150.75,
  "commissionRate": 0.1,
  "referralHistory": [
    {
      "id": "booking-123",
      "referredUserEmail": "john@example.com",
      "eventName": "Afrobeats Festival 2025",
      "ticketAmount": 45.99,
      "commission": 4.60,
      "status": "completed",
      "date": "2025-04-15T10:30:00Z"
    }
  ]
}
```

### Get User Bookings with Filter
```
GET /api/users/:userId/bookings?filter=all|upcoming|past
Authorization: Bearer <token>

Response:
{
  "bookings": [
    {
      "id": "booking-123",
      "eventId": "event-456",
      "eventName": "Afrobeats Festival",
      "eventDate": "2025-06-15T19:00:00Z",
      "ticketQuantity": 2,
      "totalAmount": 99.98,
      "status": "confirmed",
      "bookingDate": "2025-04-10T14:20:00Z",
      "ticketNumbers": ["TICKET-001", "TICKET-002"],
      "referralCode": null
    }
  ]
}
```

---

## 🤝 Admin Affiliate Management Endpoints

### Get All Affiliates
```
GET /api/admin/affiliates?status=active|suspended|all
Authorization: Bearer <admin-token>

Response:
{
  "affiliates": [
    {
      "id": "507f1f77bcf86cd799439011",
      "userId": "507f1f77bcf86cd799439012",
      "name": "John Doe",
      "email": "john@example.com",
      "referralCode": "JOHN123",
      "businessName": "Tech Events Pro",
      "totalReferrals": 45,
      "totalEarnings": 675.50,
      "commissionRate": 0.1,
      "status": "approved",
      "joinedDate": "2025-12-01T00:00:00Z"
    }
  ]
}
```

### Get Pending Affiliate Applications
```
GET /api/admin/affiliates/applications/pending
Authorization: Bearer <admin-token>

Response:
{
  "applications": [
    {
      "id": "app-123",
      "userId": "507f1f77bcf86cd799439012",
      "name": "Alex Johnson",
      "email": "alex@example.com",
      "businessName": "Tech Events Pro",
      "websiteUrl": "https://techevents.com",
      "socialMedia": "@techpro",
      "marketingStrategy": "Social media influencers",
      "expectedMonthlyReferrals": "50-100",
      "appliedDate": "2025-04-18T10:30:00Z"
    }
  ]
}
```

### Approve Affiliate Application
```
PUT /api/admin/affiliates/:applicationId/approve
Authorization: Bearer <admin-token>

Response:
{
  "id": "app-123",
  "affiliateId": "507f1f77bcf86cd799439011",
  "status": "approved",
  "referralCode": "AFRV123456",
  "message": "Affiliate approved successfully"
}
```

### Reject Affiliate Application
```
PUT /api/admin/affiliates/:applicationId/reject
Authorization: Bearer <admin-token>

Body:
{
  "reason": "Website not active"
}

Response:
{
  "id": "app-123",
  "status": "rejected",
  "reason": "Website not active"
}
```

### Process Affiliate Payout
```
POST /api/admin/affiliates/:affiliateId/payout
Authorization: Bearer <admin-token>

Body:
{
  "amount": 675.50,
  "paymentMethod": "bank_transfer",
  "notes": "May 2025 earnings"
}

Response:
{
  "payoutId": "payout-789",
  "affiliateId": "507f1f77bcf86cd799439011",
  "amount": 675.50,
  "status": "completed",
  "processedDate": "2025-04-20T15:45:00Z"
}
```

### Suspend Affiliate
```
PUT /api/admin/affiliates/:affiliateId/suspend
Authorization: Bearer <admin-token>

Body:
{
  "reason": "Policy violation"
}

Response:
{
  "id": "507f1f77bcf86cd799439011",
  "status": "suspended",
  "reason": "Policy violation"
}
```

### Reactivate Affiliate
```
PUT /api/admin/affiliates/:affiliateId/reactivate
Authorization: Bearer <admin-token>

Response:
{
  "id": "507f1f77bcf86cd799439011",
  "status": "approved"
}
```

### Get Affiliate Statistics
```
GET /api/admin/affiliates/stats
Authorization: Bearer <admin-token>

Response:
{
  "totalAffiliates": 2,
  "totalReferrals": 73,
  "totalPayoutsProcessed": 1095.75,
  "pendingPayouts": 250.00,
  "pendingApplications": 1,
  "topAffiliates": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "referrals": 45,
      "earnings": 675.50
    }
  ]
}
```

---

## 📊 Database Models to Create/Update

### Create: Affiliate Model
```javascript
// server/models/Affiliate.js

const affiliateSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  referralCode: {
    type: String,
    required: true,
    unique: true,
    sparse: true
  },
  businessName: String,
  websiteUrl: String,
  socialMedia: String,
  marketingStrategy: String,
  expectedMonthlyReferrals: String,
  
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'suspended'],
    default: 'pending'
  },
  rejectionReason: String,
  
  totalReferrals: {
    type: Number,
    default: 0
  },
  totalEarnings: {
    type: Number,
    default: 0
  },
  commissionRate: {
    type: Number,
    default: 0.1  // 10%
  },
  
  joinedDate: {
    type: Date,
    default: null  // Only set when approved
  },
  appliedDate: {
    type: Date,
    default: Date.now
  },
  approvedDate: {
    type: Date,
    default: null
  },
  rejectedDate: {
    type: Date,
    default: null
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Affiliate', affiliateSchema);
```

### Create: AffiliateApplication Model
```javascript
// server/models/AffiliateApplication.js

const affiliateApplicationSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  businessName: {
    type: String,
    required: true
  },
  websiteUrl: {
    type: String,
    required: true
  },
  socialMedia: String,
  marketingStrategy: {
    type: String,
    required: true
  },
  expectedMonthlyReferrals: String,
  
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  rejectionReason: String,
  
  appliedDate: {
    type: Date,
    default: Date.now
  },
  reviewedDate: Date,
  reviewedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

module.exports = mongoose.model('AffiliateApplication', affiliateApplicationSchema);
```

### Create: AffiliateReferral Model
```javascript
// server/models/AffiliateReferral.js

const affiliateReferralSchema = new Schema({
  affiliateId: {
    type: Schema.Types.ObjectId,
    ref: 'Affiliate',
    required: true
  },
  bookingId: {
    type: Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  referredUserId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  
  ticketAmount: Number,
  commission: Number,
  commissionRate: {
    type: Number,
    default: 0.1
  },
  
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AffiliateReferral', affiliateReferralSchema);
```

### Create: AffiliatePayout Model
```javascript
// server/models/AffiliatePayout.js

const affiliatePayoutSchema = new Schema({
  affiliateId: {
    type: Schema.Types.ObjectId,
    ref: 'Affiliate',
    required: true
  },
  
  amount: {
    type: Number,
    required: true
  },
  
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  
  paymentMethod: {
    type: String,
    enum: ['bank_transfer', 'paypal', 'stripe'],
    required: true
  },
  
  notes: String,
  
  processedDate: Date,
  
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AffiliatePayout', affiliatePayoutSchema);
```

### Update: User Model
```javascript
// Add to existing User schema in server/models/User.js

affiliateStatus: {
  type: String,
  enum: ['not-applied', 'pending', 'approved', 'rejected'],
  default: 'not-applied'
},
affiliateId: {
  type: Schema.Types.ObjectId,
  ref: 'Affiliate',
  default: null
},
referralCode: {
  type: String,
  default: null,
  sparse: true
}
```

### Update: Booking Model
```javascript
// Add to existing Booking schema in server/models/Booking.js

referralCode: {
  type: String,
  default: null
},
affiliateId: {
  type: Schema.Types.ObjectId,
  ref: 'Affiliate',
  default: null
}
```

---

## 🔄 Controller Implementation Guide

### User Affiliate Controller Methods
```javascript
// server/controllers/affiliateController.js

// Apply for affiliate program
async applyForAffiliate(req, res)
// Check if user already has pending/approved application
// Create AffiliateApplication document
// Update User.affiliateStatus to 'pending'

// Get user affiliate status
async getUserAffiliateStatus(req, res)
// Check User.affiliateStatus
// Return affiliate details if approved

// Get user referrals
async getUserReferrals(req, res)
// Query AffiliateReferral documents for this affiliate
// Calculate total referrals and earnings
// Return referral history

// Get user bookings filtered
async getUserBookings(req, res)
// Query Booking documents for user
// Filter by date (upcoming/past/all)
// Return formatted booking list
```

### Admin Affiliate Controller Methods
```javascript
// server/controllers/adminAffiliateController.js

// Get pending applications
async getPendingApplications(req, res)

// Approve application
async approveApplication(req, res)
// Create Affiliate document
// Generate unique referral code
// Update User.affiliateStatus to 'approved'
// Delete AffiliateApplication

// Reject application
async rejectApplication(req, res)
// Update AffiliateApplication.status to 'rejected'
// Update User.affiliateStatus to 'rejected'
// Send rejection email

// Process payout
async processPayout(req, res)
// Validate amount and payment method
// Create AffiliatePayout document
// Update Affiliate.totalEarnings
// Integrate with payment provider (Stripe/PayPal)

// Get affiliate statistics
async getAffiliateStats(req, res)
```

---

## 🔐 Middleware Requirements

### Role Check for Admin Endpoints
```javascript
// Ensure only admins can access affiliate admin endpoints
router.post('/admin/affiliates/:id/approve', roleMiddleware('Admin'), ...)
router.put('/admin/affiliates/:id/suspend', roleMiddleware('Admin'), ...)
```

### User Verification
```javascript
// Ensure users can only access their own data
router.get('/users/:userId/referrals', authMiddleware, userOwnershipCheck, ...)
```

---

## 🎯 Implementation Priority

### Phase 1 (Must Have)
1. AffiliateApplication model & CRUD
2. User apply for affiliate endpoint
3. Admin approve/reject endpoints
4. Referral code generation

### Phase 2 (Important)
1. AffiliateReferral tracking on booking
2. Get user referrals endpoint
3. Get user bookings endpoint
4. Affiliate stats endpoint

### Phase 3 (Nice to Have)
1. AffiliatePayout model & tracking
2. Payout processing endpoint
3. Suspend/reactivate affiliate
4. Commission rate customization

---

## 📋 Testing Checklist

```javascript
// Unit Tests
- [ ] Generate unique referral code
- [ ] Calculate commission correctly
- [ ] Filter bookings by date

// Integration Tests
- [ ] Admin can approve affiliate application
- [ ] User receives referral code on approval
- [ ] Referral credit applied to affiliate on booking
- [ ] Payout processes correctly

// E2E Tests
- [ ] Complete affiliate signup flow
- [ ] Admin approval workflow
- [ ] Commission tracking accuracy
- [ ] Payout calculation
```

---

## 🚀 Deployment Checklist

- [ ] All new models properly indexed
- [ ] API rate limiting for affiliate endpoints
- [ ] Email notifications implemented
- [ ] Error handling for edge cases
- [ ] API documentation updated
- [ ] Admin dashboard tested with real data

---

**Version**: 1.0  
**Status**: Ready for Implementation  
**Estimated Timeline**: 1-2 weeks for full integration
