# 🚀 Dashboard Login & Management Guide

## Quick Start - Login to Dashboard

### Step 1: Navigate to Login Page
Go to your website and click the **"Login"** button in the top navigation bar

**URL:** `http://localhost:5174/login`

### Step 2: Use Demo Credentials

#### 📧 Email
```
admin@afrovista.uk
```

#### 🔐 Password
```
Admin123!
```

### Step 3: Click "Login to Dashboard"
You'll be redirected to the admin dashboard automatically

---

## 📊 Dashboard Features

Once logged in, you have access to 8 powerful admin pages:

### 1. **Dashboard Home** 📈
- Overview statistics
- Total bookings, revenue, events
- Recent bookings list
- Quick actions

### 2. **Events Management** 🎪
Create, edit, and manage events
- Add new events with dates and descriptions
- Set event highlights and FAQs
- Manage event status (active/inactive)
- Upload event images

### 3. **Bookings** 🎫
Manage all ticket bookings
- View all customer bookings
- Filter by status (pending, confirmed, cancelled)
- Update booking status
- Process refunds
- Download booking details

### 4. **CMS Editor** 📝
Edit website content without coding
- Hero section content
- About page information
- Experience descriptions
- Gallery management
- Sponsor information
- FAQs

### 5. **Ticket Types** 🎟️
Manage ticket categories and pricing
- Create new ticket types
- Set ticket prices
- Define quantity limits
- Add ticket descriptions
- Enable/disable ticket sales

### 6. **Affiliates** 👥
Manage affiliate referral program
- View affiliate statistics
- Track referrals and commissions
- Generate affiliate codes
- Process payouts

### 7. **Instalment Settings** 💳
Configure payment plans
- Set instalment options (e.g., 3 payments)
- Define payment schedules
- Set interest rates (if any)
- Manage plan status

### 8. **Ticket Verification** ✅
Verify and check in tickets
- Search tickets by booking ID or email
- View ticket QR codes
- Mark tickets as checked in
- Print verification reports

---

## 🔐 Dashboard Navigation

### Left Sidebar (Desktop)
Shows all dashboard sections:
- 📊 Dashboard
- 🎪 Events
- 🎫 Bookings
- 📝 CMS Editor
- 🎟️ Ticket Types
- 👥 Affiliates
- 💳 Instalment Settings
- ✅ Ticket Verification

### Mobile Navigation
- Click the ☰ menu icon (top left)
- Dashboard links appear in a collapsible menu

### Top Right Corner
- 🌙 Theme toggle (Light/Dark mode)
- 👤 User profile
- 🚪 Logout button

---

## 💡 Common Tasks

### Add a New Event
1. Click **"Events"** in sidebar
2. Click **"+ Add New Event"** button
3. Fill in event details:
   - Event title
   - Description
   - Date and time
   - Venue/Location
   - Highlights
   - FAQs
4. Click **"Create Event"**

### Create Ticket Types
1. Click **"Ticket Types"** in sidebar
2. Click **"+ Add Ticket Type"**
3. Select the event
4. Set ticket name, price, quantity
5. Click **"Create"**

### Update Website Content
1. Click **"CMS Editor"** in sidebar
2. Select section to edit (Hero, About, etc.)
3. Update JSON content
4. Click **"Save"**
5. Changes appear on website immediately

### Process a Booking
1. Click **"Bookings"** in sidebar
2. Find the booking in the list
3. Click **"View Details"**
4. Update status if needed
5. Send confirmation email
6. Mark as processed

### Verify Tickets at Event
1. Click **"Ticket Verification"** in sidebar
2. Search by:
   - Booking ID
   - Customer email
   - Ticket code
3. View ticket details
4. Scan QR code with phone camera
5. Mark as "Checked In"

---

## 🔒 Security Tips

✅ **Do's:**
- Keep your password secure
- Log out when finished
- Use strong passwords
- Enable browser autofill for credentials

❌ **Don'ts:**
- Share your login credentials
- Leave dashboard logged in on shared computers
- Write passwords on sticky notes
- Use same password across websites

---

## 🆘 Troubleshooting

### Can't Login?
1. Check email is exactly: `admin@afrovista.uk`
2. Check password is: `Admin123!`
3. Clear browser cache (Ctrl+Shift+Delete)
4. Try incognito/private mode
5. Check MongoDB connection in backend console

### Forgot Password?
Currently, use the original credentials above. To create a new admin:

**Via Terminal:**
```bash
cd server
npm run seed
```

This resets admin credentials to default values.

### Dashboard Not Loading?
1. Check backend is running: `npm run dev` in `/server`
2. Check frontend is running: `npm run dev` in `/client`
3. Check MONGODB connection
4. Clear browser cache
5. Refresh page (F5)

### Changes Not Saving?
1. Check MongoDB connection
2. Verify all required fields are filled
3. Check browser console for errors (F12)
4. Try again in 30 seconds (server may be processing)

---

## 📱 Mobile Dashboard

The dashboard is fully responsive:
- **Tablet:** Sidebar collapses, main content adjusts
- **Mobile:** Full navigation menu (click ☰)
- **Touch-friendly:** Large buttons and spacing
- **Optimized:** Fast loading on slow connections

---

## 🔄 User Roles

Currently supported roles:
- **Admin** - Full access to dashboard (your current role)
- **Customer** - Can only view bookings (customers)

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify servers are running
3. Check browser console (F12 → Console tab)
4. Review backend logs in terminal
5. Check MongoDB Atlas connection status

---

## ✨ Tips & Tricks

- Use **dark mode** for better visibility at night
- **Filter bookings** by status to focus on pending orders
- **Bulk export** bookings to CSV for reporting
- **Schedule emails** for booking confirmations
- **Preview changes** in CMS before saving

---

## 📚 Related Documentation

- [Setup Guide](./SETUP_GUIDE.md) - How to run the app locally
- [MongoDB Setup](./MONGODB_SETUP.md) - Database configuration
- [API Documentation](./API_DOCUMENTATION.md) - Backend API reference
- [Project Summary](./COMPLETION_SUMMARY.md) - Full project overview

---

**Last Updated:** April 2026  
**Version:** 1.0.0

Happy managing! 🎉
