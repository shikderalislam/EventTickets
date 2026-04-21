# 🚀 Quick Reference - Booking & Dashboard System

## 🎯 In 60 Seconds

### **Start the App**
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2  
cd client && npm run dev

# Browser
http://localhost:5174
```

### **4 Premium Packages Available**
```
1. 🎯 Wazobia    - £1995 (Flight + Hotel + Wristband)
2. 🎵 Ibile      - £1695 (Flight + Wristband)
3. 🏛️ Badagry    - £1395 (Hotel + Wristband)
4. ✨ Eko        - £595 (Wristband Only)
```

### **User Booking Process**
```
1. Click "Packages" in navbar
2. Select a package
3. Click "Reserve Now"
4. Fill booking form
5. Click "Complete Booking"
6. ✅ Booking confirmed!
```

### **Admin Access**
```
1. Click "Login" in navbar
2. Email:    admin@afrovista.uk
3. Password: Admin123!
4. View dashboard & manage bookings
```

---

## 📍 Where Everything Is

### **User-Facing Pages**
- Home: `http://localhost:5174/`
- Packages: `http://localhost:5174/packages` ← **BOOKING HERE**
- Login: `http://localhost:5174/login`

### **Admin Dashboard Pages**
- Dashboard: `http://localhost:5174/dashboard` (after login)
- Events: `/dashboard/events`
- Bookings: `/dashboard/bookings` ← **VIEW BOOKINGS HERE**
- CMS Editor: `/dashboard/cms`
- Tickets: `/dashboard/events/:eventId/tickets`

---

## 💳 Payment Options

### **Full Payment**
- Amount: £1995 (for example)
- Due: Now
- Method: Credit card or PayPal

### **Deposit Plan (30% + 6 months)**
- Deposit (Now): £598.50
- Monthly: £232.58 (x6 months)
- Interest: 0%
- Final: By August 30, 2026

---

## ✨ What Each Package Includes

### **ALL Packages Include:**
✅ Official Afro Vista VIP wristband
✅ Private island & pool party
✅ VIP nightclub experiences
✅ Beach party
✅ Cultural & heritage tours
✅ Gala Night – African Night & Business Networking
✅ Exclusive Afro Vista welcome white party

### **Wazobia ADDS:**
✅ Return flight from UK to Lagos
✅ Airport pickup & dropoff
✅ 7-night hotel accommodation

### **Ibile ADDS:**
✅ Return flight from UK to Lagos
✅ Airport pickup & dropoff

### **Badagry ADDS:**
✅ 7-night hotel accommodation
✅ Hotel & event pickups

### **Eko - STANDALONE:**
✅ Wristband only (arrange your own travel & hotel)

---

## 🎯 5 Premium Add-Ons

Each user can add any of these:

| Icon | Add-On | Price |
|------|--------|-------|
| 🛥️ | Luxury Yacht Cruise | +£250 |
| 📸 | Professional Photoshoot | +£150 |
| 👗 | Fashion & Styling | +£200 |
| 🍽️ | Private Dining | +£180 |
| 💼 | Business Mastermind Brunch | +£120 |

---

## 📊 Admin Dashboard Functions

### **Dashboard Home**
- View statistics
- See recent bookings
- Quick overview

### **Events**
- Create/Edit events
- Manage event details
- View all events

### **Bookings** ⭐
- See all customer bookings
- Filter by status
- View customer details
- Update status
- Export bookings

### **CMS Editor**
- Edit website content
- Change hero section
- Update FAQs
- Manage descriptions

### **Ticket Management**
- Create ticket types
- Set prices & quantities
- Update availability
- Delete old tickets

### **Affiliates**
- View referral stats
- Track commissions
- Generate codes

### **Ticket Verification**
- Search tickets at event
- Scan QR codes
- Check-in system

---

## 🔐 Login Credentials

```
Email:    admin@afrovista.uk
Password: Admin123!
Role:     Admin
```

---

## 📱 Test Scenarios

### **Scenario 1: Browse Packages**
✅ Visit `/packages`
✅ See 4 package cards
✅ Click on each
✅ View all details

### **Scenario 2: Complete a Booking**
✅ Select package
✅ Click "Reserve Now"
✅ Fill form:
   - Name: Test User
   - Email: test@example.com
   - Phone: +44 123 456 7890
   - Quantity: 1
   - Payment: Full Payment
✅ See price: £1995.00
✅ Click "Complete Booking"
✅ See success message

### **Scenario 3: Admin View Booking**
✅ Login: admin@afrovista.uk / Admin123!
✅ Go to Bookings
✅ See new booking
✅ Click to view details
✅ Can update status

---

## 🆘 Quick Fixes

### **Packages Page Blank**
```
1. Check frontend is running: npm run dev (client)
2. Check URL: http://localhost:5174/packages
3. Refresh page: Ctrl+F5
4. Check console: F12 → Console tab
```

### **Dashboard Not Loading**
```
1. Make sure you're logged in
2. Email: admin@afrovista.uk
3. Password: Admin123!
4. Check backend is running: npm run dev (server)
5. Clear cache: Ctrl+Shift+Delete
```

### **Booking Form Errors**
```
1. Check all fields filled
2. Valid email required
3. Quantity must be 1 or more
4. Check backend console for errors
5. Verify MongoDB connection
```

### **Payment Not Processing**
```
1. Backend API running?
2. Check: http://localhost:5000/api/health
3. See error in F12 → Network tab
4. Check backend logs for errors
```

---

## 💡 Pro Tips

### **For Users**
✅ Early bird prices save up to £600
✅ 0% interest installments available
✅ All prices include event access
✅ Add premium extras anytime

### **For Admins**
✅ Manage all bookings in dashboard
✅ Export booking data as CSV
✅ Update customer info if needed
✅ Monitor revenue in real-time
✅ Edit website content in CMS Editor

---

## 📈 User Journey Map

```
🏠 Home
   ↓
📱 Browse Packages
   ↓
🎫 Select Package
   ↓
📝 Fill Booking Form
   ↓
💳 See Price Summary
   ↓
✅ Complete Booking
   ↓
📧 Confirmation Email
   ↓
📊 Admin Sees Booking
   ↓
🎉 Booking Confirmed!
```

---

## 📊 Data Flow

```
Frontend (React)
    ↓
Packages Page Component
    ↓
Booking Form Component
    ↓
API Request (axios)
    ↓
Backend (Express.js)
    ↓
MongoDB Database
    ↓
Booking Saved ✅
    ↓
Response to Frontend
    ↓
Success Toast & Redirect
    ↓
Admin Dashboard Updates
    ↓
Booking Visible to Admin
```

---

## 🎨 Package Colors

```
Wazobia  - 🔵 Blue to Dark Blue
Ibile    - 🟣 Purple to Dark Purple
Badagry  - 🟡 Amber to Dark Amber
Eko      - 🟨 Yellow to Dark Yellow
```

---

## ⚡ Performance Tips

✅ Use CTRL+F5 to hard refresh
✅ Clear cache regularly
✅ Close unused browser tabs
✅ Keep backend running in background
✅ Use Chrome for best performance

---

## 📞 Common Questions

### Q: Where do users book?
**A:** Go to Packages page (`/packages`) and fill the booking form

### Q: Can I edit package prices?
**A:** Yes! Create/edit tickets in Dashboard → Events → Ticket Management

### Q: How do users pay?
**A:** Full payment or 30% deposit with 6-month installments (0% interest)

### Q: Where do I see bookings?
**A:** Dashboard → Bookings (after login)

### Q: Can I send emails?
**A:** Feature ready, needs PayPal/Nodemailer configuration

### Q: What's an early bird price?
**A:** Limited-time discount (e.g., £1795 instead of £1995)

### Q: Can users add extras?
**A:** Yes! 5 premium add-ons available (yacht, photoshoot, styling, dining, mastermind)

### Q: Is it mobile friendly?
**A:** Yes! Fully responsive on all devices

---

## 🎁 Features Summary

| Feature | Mobile | Desktop | Admin |
|---------|--------|---------|-------|
| View packages | ✅ | ✅ | N/A |
| Book tickets | ✅ | ✅ | N/A |
| Payment options | ✅ | ✅ | N/A |
| View add-ons | ✅ | ✅ | N/A |
| Dashboard | ✅ | ✅ | ✅ |
| Manage bookings | ✅ | ✅ | ✅ |
| Manage tickets | ✅ | ✅ | ✅ |
| CMS editor | ✅ | ✅ | ✅ |
| Dark mode | ✅ | ✅ | ✅ |

---

## 🚀 Ready to Go!

You have a complete professional booking system:
✅ Beautiful package pages
✅ Secure booking form
✅ Admin dashboard
✅ Payment options
✅ Mobile responsive
✅ Dark mode support

**Start servers and test now!** 🎉

---

**Quick Command Reference:**

```bash
# Start backend
cd server && npm run dev

# Start frontend (new terminal)
cd client && npm run dev

# Visit website
http://localhost:5174

# Login
Email: admin@afrovista.uk
Password: Admin123!
```

---

**Happy booking! 🎊**

Last Updated: April 2026 | Version 1.0.0
