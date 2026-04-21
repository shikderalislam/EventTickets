# MongoDB Atlas Setup Instructions

## ⚠️ Current Issue
Authentication failed for your MongoDB connection. This is typically caused by:

1. **IP Whitelist Not Configured** (Most Common)
2. **Password Contains Special Characters** (Not Properly URL-Encoded)
3. **Wrong Database Credentials**

---

## ✅ Step-by-Step Fix

### Step 1: Whitelist Your IP in MongoDB Atlas

1. Go to: https://www.mongodb.com/cloud/atlas
2. Log in with your account
3. Go to **Security** → **Network Access**
4. Click **Add IP Address**
5. Select **Allow access from anywhere** (for development)
   - Or enter your IP address: Go to https://whatismyipaddress.com to find it
6. Click **Confirm**

### Step 2: Reset Your Database Password

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click your **Cluster** 
3. Go to **Security** → **Database Access**
4. Find user `shikderalislam_db_user`
5. Click the **Edit** button (pencil icon)
6. Click **Edit Password**
7. Generate a new password or edit it
8. **Important**: If password contains special characters, MongoDB will show you the URL-encoded version
9. Copy the entire connection string it provides

### Step 3: Update Your .env File

Replace the MONGODB_URI in `server/.env` with the new connection string:

```bash
# Example format:
MONGODB_URI=mongodb+srv://shikderalislam_db_user:YOUR_PASSWORD_HERE@cluster0.lxlbmoy.mongodb.net/?appName=Cluster0
```

**Important**: Use the exact string MongoDB gives you (it handles URL encoding automatically)

### Step 4: Test the Connection Again

```bash
cd C:\Users\Pc\Desktop\EventsTicket\server
node mongodbTest.js
```

---

## 🆘 Still Not Working?

Try these steps:

1. **Verify the password is exactly right**
   - Go back to MongoDB Atlas
   - Create a NEW database user with a simpler password (no special characters)
   - Example: `SecurePass123`

2. **Check Network Connection**
   - Open PowerShell and run:
   ```powershell
   ping cluster0.lxlbmoy.mongodb.net
   ```

3. **Use MongoDB Shell to Test**
   ```bash
   mongosh "mongodb+srv://shikderalislam_db_user:YOUR_PASSWORD@cluster0.lxlbmoy.mongodb.net/"
   ```

4. **Contact MongoDB Support**
   - If still failing, check MongoDB Atlas dashboard for error messages

---

## 📝 Quick Reference

**Your Connection Details (from .env):**
- Username: `shikderalislam_db_user`
- Cluster: `cluster0.lxlbmoy.mongodb.net`
- Database: `afrovista` (or default)

**MongoDB Atlas URL**: https://www.mongodb.com/cloud/atlas

---

**Once working**, run:
```bash
# Seed database with sample data
npm run seed

# Start the application
npm run dev
```

