# 🚀 Quick Start Guide - RentalHub

Get started with the RentalHub application in 5 minutes!

## ⚡ Quick Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at: **http://localhost:5173**

---

## 🎯 First Steps

### 1. Login with Demo Account

**Admin Account:**
- Email: `admin@rental.com`
- Password: `admin123`

**Regular User Account:**
- Email: `user@rental.com`  
- Password: `user123`

### 2. Or Create New Account

Click **"Register"** → Fill in your details → You're in!

---

## 📱 What Can You Do?

### As a Regular User:

#### Browse Properties
1. Click **"Properties"** in navbar
2. View all available rental properties
3. Click on any property to see details

#### Search for Properties
1. Use the search bar on home page
2. Filter by:
   - Location (e.g., "New York")
   - Property Type (Apartment, House, Villa, etc.)
   - Price Range (Min/Max)
3. Click **"Search Properties"**

#### Book a Property
1. Go to any property details page
2. Click **"Book Now"**
3. Select start and end dates
4. Submit booking request
5. View booking status in your dashboard

#### List Your Property
1. Click **"Add Property"** in navbar
2. Fill in property details:
   - Title, Location, Price
   - Bedrooms, Bathrooms, Area
   - Description
   - Amenities
   - Images
3. Submit for admin approval
4. Track status in your dashboard

#### Manage Your Listings
1. Click **"Dashboard"** in navbar
2. View your properties
3. See property status (Pending/Approved/Rejected)
4. Delete properties you own

---

### As an Admin:

#### Access Admin Dashboard
1. Login with admin account
2. Click **"Admin"** in navbar
3. View statistics overview

#### Approve/Reject Properties
1. Go to Admin Dashboard
2. Click **"Properties"** tab
3. Review pending properties
4. Click ✓ to approve or ✗ to reject
5. Click 🗑️ to delete

#### Manage Users
1. Go to Admin Dashboard
2. Click **"Users"** tab
3. View all registered users
4. Delete users if needed (cannot delete other admins)

#### Monitor Bookings
1. Go to Admin Dashboard
2. Click **"Bookings"** tab
3. View all booking activity
4. See booking statuses

---

## 🎨 Key Features to Try

### 1. Responsive Design
- Open on mobile/tablet
- Resize browser window
- Everything adapts automatically!

### 2. Real-time Search
- Type in search location
- Select filters
- Results update instantly

### 3. Property Cards
- Hover over property cards
- Beautiful hover effects
- Quick property info

### 4. Booking System
- Simple date selection
- Automatic price calculation
- Instant booking submission

### 5. Dashboard Analytics
- User dashboard shows your activity
- Admin dashboard shows platform statistics
- Real-time data updates

---

## 📊 Sample Data

The app comes pre-loaded with:
- ✅ 2 demo users (admin & user)
- ✅ 3 sample properties
- ✅ Beautiful property images

**Want fresh start?**
Clear browser localStorage and refresh!

---

## 🔧 Common Tasks

### Add Your First Property
```
1. Login → "Add Property" button
2. Fill form (all fields marked with * are required)
3. Add amenities (WiFi, Parking, etc.)
4. Submit → Wait for admin approval
```

### Make Your First Booking
```
1. Browse properties → Pick one you like
2. Click "View Details"
3. Click "Book Now"
4. Select dates → Submit
5. View in Dashboard → "My Bookings" tab
```

### Approve Property (Admin)
```
1. Admin login → "Admin" button
2. Properties tab → Find pending properties
3. Click checkmark to approve
4. Property now visible to all users
```

---

## 💡 Pro Tips

1. **Use Search Filters**: Narrow down properties quickly with location and price filters

2. **Check Property Status**: In your dashboard, green badge = approved, yellow = pending

3. **Cancel Bookings**: Only pending bookings can be cancelled

4. **Admin Power**: Admins can see ALL properties, even pending ones

5. **Mobile Friendly**: Try on your phone - fully responsive!

---

## 🐛 Troubleshooting

### Can't Login?
- Double-check credentials
- Use demo accounts to test
- Clear browser cache if stuck

### Data Not Saving?
- Check if localStorage is enabled
- Try different browser
- Clear localStorage and restart

### Property Not Showing?
- If you're not admin, only approved properties show
- Check status in dashboard
- Login as admin to see all

### Booking Not Working?
- Must be logged in
- Cannot book your own property
- Select valid date range

---

## 📚 Learn More

- **Full Documentation**: See `PROJECT_DOCUMENTATION.md`
- **API Reference**: See `API_ENDPOINTS.md`
- **Need Help?**: Check the documentation files

---

## 🎓 Tutorial Walkthrough

### Complete User Journey (5 minutes):

1. **Open app** → See beautiful landing page
2. **Click "Register"** → Create account (user@test.com / test123)
3. **Browse home page** → See featured properties
4. **Use search bar** → Try "New York" location
5. **Click property card** → View full details
6. **Click "Book Now"** → Select dates (today to 1 month later)
7. **Submit booking** → Redirected to dashboard
8. **View "My Bookings"** → See your booking
9. **Click "Add Property"** → Fill form
10. **Submit property** → See "pending" status
11. **Logout** → Login as admin
12. **Go to Admin Dashboard** → Approve your property
13. **Logout** → Login as your user again
14. **Check dashboard** → Property now "approved"!

### Complete Admin Journey (3 minutes):

1. **Login as admin** (admin@rental.com / admin123)
2. **Check dashboard** → See statistics cards
3. **View Properties tab** → See all listings
4. **Approve pending property** → Click checkmark
5. **View Users tab** → See all registered users
6. **View Bookings tab** → Monitor activity
7. **Test search** → All properties visible to admin
8. **Click property** → Delete option available

---

## 🚀 Next Steps

Now that you're familiar with the app:

1. ✅ Explore all pages
2. ✅ Test different user roles
3. ✅ Try all features
4. ✅ Read full documentation
5. ✅ Consider converting to real backend (see docs)

---

## ⭐ Key Highlights

- **No Backend Setup**: Works immediately with localStorage
- **Full CRUD**: Create, Read, Update, Delete operations
- **Role-Based**: User and Admin roles
- **Responsive**: Works on all devices
- **Production-Ready UI**: Bootstrap 5 styling
- **Type-Safe**: TypeScript throughout
- **Ready to Scale**: Easy to convert to real backend

---

**Enjoy building with RentalHub! 🏠**

For detailed information, see `PROJECT_DOCUMENTATION.md`
