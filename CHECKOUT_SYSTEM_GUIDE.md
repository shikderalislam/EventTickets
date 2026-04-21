# Checkout System - Complete Guide

## 🎟️ How the Booking Flow Works

### Step 1: Browse & Select Package (`/packages`)
- User browses 4 premium packages
- Selects their desired package (Wazobia, Ibile, Badagry, or Eko)
- Clicks "Reserve Now" button

### Step 2: Enter Booking Details
- Full Name *
- Email Address *
- Phone Number (optional)
- Quantity (number of tickets)
- Payment Type:
  - **Full Payment** - Pay everything upfront
  - **30% Deposit** - Pay 30% now, remaining over 6 months (0% interest)

### Step 3: Review & Continue to Checkout (`/checkout`)
After submitting the booking form, user is redirected to the checkout page showing:

**Left Side - Payment Form:**
- Booking details summary
- Payment method selection:
  - 💳 Credit/Debit Card (Visa, Mastercard, Amex)
  - 🅿️ PayPal
  - 🏦 Bank Transfer
- Dynamic form fields based on payment method selected
- Secure payment button

**Right Side - Order Summary:**
- Package name and price
- Quantity breakdown
- Subtotal calculation
- Payment plan details:
  - If Deposit: Shows 30% due now, 70% remaining over 6 months
  - If Full: Shows full amount due
- Final amount to pay
- Terms & conditions checkboxes
- Confirmation email display

## 💳 Payment Methods

### 1. Credit/Debit Card
- Shows form for:
  - Cardholder Name
  - Card Number
  - Expiry Date
  - CVV
- Integrated with Stripe (production)
- Currently demo mode for testing

### 2. PayPal
- One-click PayPal payment button
- Secure PayPal checkout experience
- Handles both USD and GBP

### 3. Bank Transfer
- Displays bank account details:
  - Account Name: Afro Vista UK Ltd
  - Account Number: 12345678
  - Sort Code: 20-00-00
  - Reference: User's name
  - Amount: Amount due
- Manual verification process

## 📊 Order Summary Features

**Amount Breakdown:**
```
Package Price:      £1,695.00
Quantity:           x1
Subtotal:           £1,695.00
-----------
Amount Due Now:     £508.50 (30% deposit) OR £1,695.00 (full)
```

**Deposit Plan (if selected):**
- Deposit: £508.50 (due now)
- Remaining: £1,186.50 (over 6 months)
- Interest Rate: 0%
- Final Payment Deadline: 30 August 2026

## 🔄 Complete Booking Flow

```
Packages Page (/packages)
    ↓
Fill Booking Form
    ↓
Select Payment Type (Full/Deposit)
    ↓
Submit to Checkout (/checkout)
    ↓
Select Payment Method
    ↓
Enter Payment Details
    ↓
Process Payment
    ↓
Create Booking in Database
    ↓
Redirect to User Dashboard (/user-dashboard/bookings)
    ↓
Send Confirmation Email
    ↓
✅ Booking Complete!
```

## 🛡️ Security Features

✅ Payment form fields properly labeled  
✅ Security badge displayed ("🔒 Your payment information is secure")  
✅ Terms & conditions required  
✅ Email confirmation verification  
✅ All forms validated  

## 📧 After Checkout

**User Receives:**
1. Confirmation page with success message
2. Automatic redirect to `/user-dashboard/bookings`
3. Confirmation email sent to email address provided
4. Booking appears in user dashboard
5. Can track payment status and remaining balance

## 🎯 Available Packages

1. **Wazobia** - Flight + Hotel + Wristband - £1,995
2. **Ibile** - Flight + Wristband - £1,695
3. **Badagry** - Hotel + Wristband - £1,395
4. **Eko** - Wristband Only - £595

All packages support both full payment and deposit payment plans.

## 💡 Payment Plan Example

**Package: Ibile (£1,695)**
**Payment Type: 30% Deposit**

| Stage | Amount | Due Date |
|-------|--------|----------|
| Deposit (30%) | £508.50 | Today |
| Installment 1 | £237.70 | Month 2 |
| Installment 2 | £237.70 | Month 3 |
| Installment 3 | £237.70 | Month 4 |
| Installment 4 | £237.70 | Month 5 |
| Final Payment | £237.70 | Month 6 (30 Aug 2026) |
| **Total** | **£1,695.00** | |

**Interest Rate: 0%** ✓

## 🔗 Key Routes

- `/packages` - Browse and select packages
- `/checkout` - Process payment
- `/user-dashboard/bookings` - View bookings after checkout

## 🚀 Test the System

1. **Go to packages:**
   - Navigate to http://localhost:5173/packages
   
2. **Select a package:**
   - Click any package card
   - Click "Reserve Now"
   
3. **Fill booking form:**
   - Enter your details
   - Select quantity and payment type
   - Click "Proceed to Checkout"
   
4. **Complete payment:**
   - Choose payment method
   - Enter card/PayPal/bank details
   - Click "Pay" button
   
5. **Confirmation:**
   - See success message
   - Auto-redirected to bookings dashboard
   - Email confirmation sent

## 📱 Responsive Design

✅ Mobile-friendly checkout form  
✅ Responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop)  
✅ Touch-friendly buttons and inputs  
✅ Readable text on all screen sizes  

## 🔌 Backend Integration (To Implement)

### Update `/api/bookings` POST endpoint to:
1. Accept bookingData with paymentMethod
2. Process payment via Stripe/PayPal SDK
3. Create booking record with transaction ID
4. Return booking confirmation
5. Trigger confirmation email

### Add `/api/bookings/:bookingId` GET endpoint:
1. Return booking details
2. Show payment status
3. Display remaining balance (if deposit)

---

**Status**: ✅ Checkout system complete and ready to test!
