# 🎟️ AfroVistaUK Event Ticketing Platform

**A complete, production-ready full-stack event ticketing system with admin dashboard, booking management, and affiliate program.**

Built with React 18 + Vite, Node.js/Express, and MongoDB for premium African cultural events.

## ✨ Key Features

### Public Features
✅ **Home Page** - Countdown timer, event details, FAQ accordion  
✅ **Experience Page** - CMS-driven content showcase  
✅ **About Page** - Company story, mission, vision, team  
✅ **Packages Page** - Complete booking with instalment calculator  
✅ **Gallery Page** - Masonry layout with lightbox and filtering  
✅ **Sponsors Page** - Tier-based sponsor display  
✅ **Affiliate Page** - Referral program with code generation  
✅ **Verify Page** - Ticket verification with QR code support  

### Admin Dashboard
✅ **Dashboard** - Statistics and recent activity  
✅ **Events** - Full CRUD event management  
✅ **Bookings** - View and manage all bookings with filtering  
✅ **CMS Editor** - Edit all site content sections  
✅ **Event Tickets** - Manage ticket types and inventory  
✅ **Affiliates** - Track referrals and payouts  
✅ **Instalment Settings** - Configure payment plans  
✅ **Ticket Verification** - Verify and check-in guests  

### Core Functionality
- 🔐 JWT Authentication with refresh tokens
- 📧 Email confirmations with QR codes
- 💳 Instalment payment tracking
- 🤝 Affiliate commission system
- 🎨 Dark/Light theme support
- 📱 Mobile responsive design
- 🔢 Unique ticket IDs (AVK-XXXXXXXX-XXXX)
- ✅ Role-based access control

## 🛠 Tech Stack

### Frontend
```
React 18 + Vite
Tailwind CSS (Custom theme: Purple #4a1d6f, Gold #d4af37)
React Router v6 (Client-side routing)
Zustand (State management with localStorage)
Axios (HTTP client with JWT interceptors)
React Hook Form + Zod (Form validation)
Framer Motion (Animations)
Sonner (Toast notifications)
React Helmet (SEO meta tags)
```

### Backend
```
Node.js + Express.js
MongoDB + Mongoose
JWT Authentication (15m access, 7d refresh)
Nodemailer (Gmail SMTP for emails)
QRCode Library (Ticket QR generation)
Zod (Request validation)
CORS & Security Middleware
```

## 📋 Project Structure

```
EventsTicket/
├── server/                          # Backend (Node.js + Express)
│   ├── models/                      # MongoDB schemas
│   ├── routes/                      # API endpoints
│   ├── controllers/                 # Request handlers
│   ├── middleware/                  # Auth, validation, errors
│   ├── services/                    # Business logic
│   ├── server.js                    # Express app
│   ├── seed.js                      # Database seeding
│   └── .env.example                 # Environment template
│
├── client/                          # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/                   # Page components (Home, Packages, Dashboard, etc)
│   │   ├── layouts/                 # Layout components (Navbar, Footer, Dashboard)
│   │   ├── stores/                  # Zustand stores (auth, events, bookings, ui)
│   │   ├── lib/                     # Utilities (apiClient, validation, SEO)
│   │   ├── App.jsx                  # Main router
│   │   ├── main.jsx                 # Entry point
│   │   └── index.css                # Global styles
│   ├── vite.config.js               # Vite configuration
│   └── .env.example                 # Environment template
│
├── SETUP_GUIDE.md                   # Detailed setup and deployment guide
└── README.md                        # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB Atlas account (free)
- Gmail account (with app-specific password)

### Installation

```bash
# Install backend
cd server
npm install
cp .env.example .env  # Edit with your credentials

# Install frontend
cd ../client
npm install
cp .env.example .env

# Seed database (optional)
cd ../server
npm run seed

# Start backend (Terminal 1)
npm run dev
# Expected: Server running on port 5000

# Start frontend (Terminal 2)
cd ../client
npm run dev
# Expected: http://localhost:5173
```

### First Login
```
Email: admin@afrovista.uk
Password: Admin123!
```

👉 **[Full Setup Guide](./SETUP_GUIDE.md)** for complete configuration instructions

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token

### Events
- `GET /api/events` - List all
- `POST /api/events` - Create (admin)
- `PUT /api/events/:id` - Update (admin)
- `DELETE /api/events/:id` - Delete (admin)

### Tickets
- `GET /api/tickets/:eventId` - Get types
- `POST /api/tickets` - Create (admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - List (admin)
- `PUT /api/bookings/:id` - Update status (admin)

### Verification
- `POST /api/verify/check-ticket` - Verify ticket
- `POST /api/verify/check-in` - Check in guest

### CMS
- `GET /api/cms/:section` - Get content
- `PUT /api/cms/:section` - Update (admin)

### Affiliates
- `POST /api/affiliates/generate` - Generate code
- `GET /api/affiliates` - List (admin)

## 🎨 Design System

- **Primary Color**: `#4a1d6f` (Purple)
- **Secondary Color**: `#d4af37` (Gold)
- **Headings**: Playfair Display font
- **Body**: Inter font
- **Dark Mode**: Full support
- **Responsive**: Mobile-first

## 🛠 Development Commands

```bash
# Backend
cd server
npm run dev        # Start with nodemon
npm run seed       # Seed database
node -c server.js  # Check syntax

# Frontend
cd client
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview build
```

## 📧 Email Configuration

1. Enable 2FA on Gmail
2. Generate app password: https://myaccount.google.com/apppasswords
3. Add to `server/.env`:
   ```
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_16_char_app_password
   ```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku)
Set environment variables on platform and deploy

### Database (MongoDB Atlas)
Already cloud-hosted - configure IP whitelist

## ✅ Testing Checklist

- [ ] All public pages load
- [ ] Booking flow works end-to-end
- [ ] Admin dashboard functional
- [ ] Email confirmations send
- [ ] QR codes generate
- [ ] Dark mode toggle works
- [ ] Mobile responsive

## 📝 License

Private - AfroVistaUK © 2024

## 🤝 Support

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup and troubleshooting

---

**Start here**: Follow [Quick Start](#-quick-start) above!
npm run dev
```

The app should be available at `http://localhost:5173`

## 📝 Default Credentials

After seeding:
- **Email:** admin@afrovista.uk
- **Password:** Admin123!

## 🔑 API Routes (Phase 3)

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token

### Public Events
- `GET /api/events` - List all events
- `GET /api/events/:id` - Get event details
- `GET /api/events/:id/ticket-types` - Get ticket types for event

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking details

### Verification
- `POST /api/verify/check-ticket` - Verify ticket status
- `POST /api/verify/check-in` - Mark ticket as checked in

### Admin (Protected)
- `POST /api/admin/events` - Create event
- `PUT /api/admin/events/:id` - Update event
- `GET /api/admin/bookings` - List all bookings
- Plus many more...

## 🎨 Design System

### Colors
- **Primary:** Deep Purple (`#4a1d6f`)
- **Secondary:** Gold (`#d4af37`)
- **Dark:** Black (`#1a1a1a`)
- **Light:** White (`#ffffff`)
- **Accent:** Orange (`#ff6b35`)

### Typography
- **Headings:** Playfair Display (serif)
- **Body:** Inter (sans-serif)

## 📦 Build & Deploy

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy dist/ folder
```

### Backend (Render/Railway/Heroku)
```bash
cd server
npm start
# Set environment variables in your hosting platform
```

## 🧪 Testing Checklist

- [ ] User registration and login
- [ ] Event listing and details
- [ ] Booking flow (select ticket, enter details, payment method)
- [ ] Instalment plan calculation
- [ ] Ticket PDF generation and email delivery
- [ ] Ticket verification (QR scan)
- [ ] Admin dashboard access and CRUD operations
- [ ] CMS edits reflecting on public pages
- [ ] Dark/light theme toggle
- [ ] Mobile responsiveness
- [ ] Affiliate registration and referral tracking

## 🐛 Troubleshooting

### Server won't start
- Check MongoDB connection string in `.env`
- Ensure all environment variables are set
- Try `npm install` again

### Frontend not loading
- Clear browser cache
- Check that backend is running
- Verify `VITE_API_URL` in client `.env`

### Email not sending
- Verify Gmail App Password (not your regular password)
- Enable "Less secure app access" or use 2FA with App Password
- Check Nodemailer configuration

### PayPal integration issues
- Use sandbox credentials from PayPal dashboard
- Verify Client ID and Secret are correct
- Test payment with PayPal test accounts

## 📚 Documentation

Detailed documentation for each phase is available in the implementation plan.

## 📞 Support

For issues or questions, please refer to the implementation guide in `/memories/session/plan.md`

## 📄 License

MIT License

---

**Status:** Phase 1 Complete ✅ - Infrastructure ready for Phase 2 (Database Models & Auth)
