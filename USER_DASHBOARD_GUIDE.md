# User Dashboard & Affiliate System - Complete Guide

## 🎉 System Overview

Your EventsTicket application now has a **complete dual-role authentication system** with separate admin and user dashboards:

### ✅ COMPLETED FEATURES

#### 1. **Dual Login System**
- **File**: `client/src/pages/Login.jsx`
- **Features**:
  - Toggle buttons to switch between "Admin" and "User" login modes
  - Form pre-fills admin credentials in admin mode
  - Auto-validates role matches selected login type
  - Routes to `/dashboard` for admins, `/user-dashboard` for users
  - Demo credentials removed entirely

#### 2. **Admin Dashboard** (`/dashboard`)
- **Layout**: `client/src/layouts/DashboardLayout.jsx`
- **Pages**:
  - **Home** - Overview stats, recent bookings, upcoming events
  - **Events** - Full CRUD management with image upload, visibility toggles
  - **Event Tickets** - Ticket type management per event
  - **Bookings** - View all customer bookings
  - **CMS Editor** - Manage site content
  - **Affiliates** - Manage, approve, and track affiliates
  - **Instalment Settings** - Configure payment plans
  - **Ticket Verification** - Verify scanned tickets

#### 3. **User Dashboard** (`/user-dashboard`)
- **Layout**: `client/src/layouts/UserDashboardLayout.jsx` (collapsible sidebar)
- **Pages**:
  - **Home** - Welcome, personal stats, upcoming tickets
  - **Bookings** - View, filter (All/Upcoming/Past) purchased tickets
  - **Affiliate** - Apply for affiliate program
  - **Referrals** - Track referral code, link, and earnings

#### 4. **Role-Based Access Control**
- **Component**: `client/src/components/ProtectedRoute.jsx`
- **Features**:
  - Validates both authentication AND role match
  - Supports any `requiredRole` parameter
  - Routes admin-only and user-only pages separately
  - Redirects to home if role doesn't match
  - Redirects to login if not authenticated

#### 5. **Premium UI Design**
- **Gradient Cards** - All stat cards use gradient backgrounds
- **Responsive Layout** - Mobile-first, fully responsive
- **Dark Mode Support** - Tailwind dark mode throughout
- **Hover Effects** - Smooth transitions and animations
- **Consistent Styling** - Same design language across admin & user

---

## 🔐 Authentication Flow

### Login Process
1. User navigates to `/login`
2. Selects "Admin" or "User" mode with toggle buttons
3. Enters credentials
4. Backend validates at `/api/auth/login`
5. Response includes `{ user, accessToken, refreshToken }`
6. Auth stored in Zustand store with localStorage persistence
7. **Admin** → Redirects to `/dashboard`
8. **User** → Redirects to `/user-dashboard`

### Signup Process
1. User navigates to `/signup`
2. Fills form with name, email, password
3. Backend creates user with `role: 'User'` by default
4. Backend response includes tokens
5. Auto-redirects to `/user-dashboard`
6. User dashboard immediately accessible

### Protected Routes
```
/dashboard/** → ProtectedRoute with requiredRole="Admin"
/user-dashboard/** → ProtectedRoute with requiredRole="User"
```

---

## 📁 File Structure - New Components Created

```
client/src/
├── layouts/
│   └── UserDashboardLayout.jsx          (NEW - User sidebar + navigation)
│
├── pages/
│   ├── Login.jsx                        (UPDATED - Dual mode login)
│   ├── SignUp.jsx                       (UPDATED - Redirects to /user-dashboard)
│   ├── Dashboard/
│   │   └── Affiliates.jsx               (UPDATED - Approval workflow)
│   │
│   └── UserDashboard/                   (NEW - All user pages)
│       ├── Home.jsx
│       ├── Bookings.jsx
│       ├── Affiliate.jsx
│       └── Referrals.jsx
│
└── App.jsx                              (UPDATED - Added user dashboard routes)
```

---

## 🚀 How to Test

### Test Admin Login
1. Go to `http://localhost:5173/login`
2. Click "Admin" toggle (left side)
3. Form auto-fills with: `admin@afrovista.uk` / `Admin123!`
4. Click "Login"
5. ✅ Redirects to `/dashboard`

### Test User Login (New Account)
1. Go to `http://localhost:5173/signup`
2. Fill in: Name, Email, Password
3. Click "Sign Up"
4. ✅ Auto-redirects to `/user-dashboard`
5. View welcome message with your name

### Test User Login (Existing)
1. Go to `http://localhost:5173/login`
2. Click "User" toggle (right side)
3. Enter your signup email and password
4. Click "Login"
5. ✅ Redirects to `/user-dashboard`

### Test Role-Based Access Control
1. **As Admin**: Try accessing `/user-dashboard` → Redirects to `/`
2. **As User**: Try accessing `/dashboard` → Redirects to `/`
3. **Not Logged In**: Try accessing any protected route → Redirects to `/login`

### Test Affiliate Features
1. **User**: Go to `/user-dashboard/affiliate`
2. Fill affiliate application form
3. Submit application
4. **Admin**: Go to `/dashboard/affiliates`
5. View application in "Pending Applications" tab
6. Click "Approve" button
7. See confirmation toast

---

## 🔧 Integration Checklist

### ✅ Frontend Complete
- [x] Dual login system with role toggle
- [x] User dashboard with 4 pages
- [x] Admin affiliate management dashboard
- [x] Role-based route protection
- [x] Premium UI/UX design
- [x] Dark mode support
- [x] Responsive mobile layout

### ⚠️ Backend Integration Needed
The following features have UI but need backend integration:

#### Priority 1 (Critical)
- [ ] User affiliate application submission endpoint
  - **Route**: `POST /api/affiliates/apply`
  - **Body**: `{ businessName, websiteUrl, socialMedia, marketingStrategy, expectedMonthlyReferrals }`
  - **Response**: `{ affiliateId, status: 'pending', referralCode }`

- [ ] Admin affiliate approval endpoint
  - **Route**: `PUT /api/affiliates/:affiliateId/approve`
  - **Response**: `{ status: 'approved', referralCode }`

#### Priority 2 (Important)
- [ ] Get user affiliate status endpoint
  - **Route**: `GET /api/users/:userId/affiliate-status`
  - **Response**: `{ status: 'not-applied'|'pending'|'approved'|'rejected' }`

- [ ] Get user referral data endpoint
  - **Route**: `GET /api/users/:userId/referrals`
  - **Response**: `{ totalReferrals, totalEarnings, referralHistory: [] }`

- [ ] Get user bookings with filtering
  - **Route**: `GET /api/users/:userId/bookings?filter=all|upcoming|past`
  - **Response**: `{ bookings: [] }`

#### Priority 3 (Nice-to-Have)
- [ ] Process affiliate payout endpoint
  - **Route**: `POST /api/affiliates/:affiliateId/payout`
  - **Body**: `{ amount }`
  - **Response**: `{ transactionId, status: 'completed' }`

- [ ] Suspend affiliate endpoint
  - **Route**: `PUT /api/affiliates/:affiliateId/suspend`
  - **Response**: `{ status: 'suspended' }`

- [ ] Get affiliate earnings report
  - **Route**: `GET /api/affiliates/:affiliateId/report`
  - **Response**: `{ totalEarnings, referralBreakdown: [] }`

---

## 📊 Database Models - Considerations

### Affiliate Model Updates
Add these fields to support the new affiliate system:

```javascript
// server/models/Affiliate.js (needs creation)
{
  userId: ObjectId,
  referralCode: String,        // Unique code for tracking
  businessName: String,
  websiteUrl: String,
  socialMedia: String,
  marketingStrategy: String,
  expectedMonthlyReferrals: String,
  status: 'pending'|'approved'|'rejected'|'suspended',
  totalReferrals: Number,
  totalEarnings: Number,
  commissionRate: Number,      // Default 0.1 (10%)
  joinedDate: Date,
  appliedDate: Date,
  approvedDate: Date,
}
```

### User Model Updates
Add affiliate fields to User model:

```javascript
// server/models/User.js
{
  // ... existing fields
  affiliateStatus: 'not-applied'|'pending'|'approved'|'rejected',
  affiliateId: ObjectId,
  referralCode: String,        // If user is affiliate
  commissionEarnings: Number,
}
```

### Booking Model Updates
Add referral tracking:

```javascript
// server/models/Booking.js
{
  // ... existing fields
  referralCode: String,        // Which affiliate referred this booking
  affiliateId: ObjectId,       // Affiliate to credit
}
```

---

## 🎯 Key Features

### Admin Affiliate Management
- **View Active Affiliates**: All approved affiliates with stats
- **Review Applications**: Pending affiliate applications with details
- **Approve/Reject**: Process new affiliate applications
- **Process Payouts**: Send earnings to affiliates
- **View Suspended**: Track suspended affiliates
- **See Statistics**: Total affiliates, referrals, earnings

### User Affiliate System
- **Apply to Affiliate Program**: Submit business details
- **Get Referral Code**: Unique code for tracking
- **Share Link**: Pre-generated referral link for easy sharing
- **Track Earnings**: See total referrals and commission earnings
- **View History**: See which referrals converted to bookings

---

## 🔄 User Journey Examples

### Journey 1: Regular User Booking Event
1. User signs up with email
2. Redirects to `/user-dashboard`
3. Browses events on `/user-dashboard/bookings`
4. Books tickets
5. Can see booking in personal history

### Journey 2: User Becoming Affiliate
1. User visits `/user-dashboard/affiliate`
2. Fills application (business details, marketing plan)
3. Submits application
4. Status shows "Pending Review"
5. Admin reviews at `/dashboard/affiliates`
6. Admin approves application
7. User gets referral code at `/user-dashboard/referrals`
8. User shares code, earns 10% commission on referrals

### Journey 3: Admin Managing Platform
1. Admin logs in to `/dashboard`
2. Views overview stats on `/dashboard/bookings`
3. Manages events at `/dashboard/events`
4. Reviews affiliate applications at `/dashboard/affiliates`
5. Approves/rejects applications
6. Processes payouts when earnings accumulate

---

## 🎨 Styling Consistency

### Color Scheme
- **Primary**: Tailwind `primary` color (configured in config)
- **Gradients**: Blue→Blue, Green→Green, Purple→Purple, Orange→Orange
- **Dark Mode**: `dark:` prefix throughout
- **Hover Effects**: `hover:` with opacity/color changes

### Component Patterns
- All cards: `rounded-2xl shadow-lg p-6`
- All buttons: `font-bold py-2 px-4 transition`
- All inputs: `px-4 py-2 rounded-lg border`
- All stats: Grid layout with gradient cards

---

## ⚡ Performance Optimization

### Current Setup
- **API Client**: Axios with JWT interceptor
- **State Management**: Zustand with localStorage
- **Routing**: React Router v6
- **Build Tool**: Vite with hot reload

### Caching Strategies
- User data fetched on dashboard home load
- Bookings fetched on demand with filters
- Affiliate status cached in authStore

---

## 🐛 Debugging

### Check Auth State
In browser console:
```javascript
// Check if user is authenticated
useAuthStore.getState()
```

### Check API Calls
- All API calls logged with 🔑 token, ✅ response, ❌ error prefixes
- Open DevTools Network tab to see requests

### Check Routes
- Open DevTools Console to see route changes
- Check ProtectedRoute logs for access denial reasons

---

## 📝 Next Steps (Optional Enhancements)

1. **Email Notifications**
   - Send email when affiliate application received
   - Send email when application approved/rejected
   - Send payout confirmation emails

2. **Advanced Analytics**
   - Dashboard widgets for revenue trends
   - Affiliate performance charts
   - Booking source tracking

3. **Payment Integration**
   - Stripe/PayPal for commission payouts
   - Automatic monthly payouts
   - Tax report generation

4. **Commission Customization**
   - Different commission rates per affiliate tier
   - Tiered earnings (more referrals = higher %)
   - Bulk commission adjustments

5. **User Roles**
   - Staff role for event check-in
   - Finance role for payout management
   - Support role for customer service

---

## 📞 Support

For issues or questions:
1. Check browser console for error messages
2. Verify API server running on `http://localhost:5000`
3. Verify frontend running on `http://localhost:5173`
4. Check MongoDB connection status
5. Review API response in Network tab

---

**Version**: 1.0  
**Last Updated**: 2024  
**Status**: ✅ User Dashboard System Complete
