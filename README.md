# 🏠 RentalHub - Property Rental Management System
# Rental Property Management App

This project is a MERN stack based application for managing rental properties.

Features:
- View rental properties
- Property listing system
- User-friendly interface

A full-featured property rental management application built with React, TypeScript, and Bootstrap. Features complete user authentication, role-based access control, property management, search & filtering, and a booking system.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952b3.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)

---

## ✨ Features

### 🔐 Authentication System
- User registration and login
- JWT-based authentication (simulated)
- Password validation
- Protected routes
- Logout functionality

### 👥 Role-Based Access Control
- **User Role**: List properties, make bookings, manage own listings
- **Admin Role**: Approve/reject properties, manage users, full system access

### 🏡 Property Management
- **CRUD Operations**: Create, Read, Update, Delete properties
- **Property Details**: Title, location, price, type, description, images, amenities
- **Property Types**: Apartment, House, Villa, Studio, Condo
- **Approval System**: Admin approval required for new listings
- **Status Tracking**: Pending, Approved, Rejected

### 🔍 Advanced Search & Filter
- Search by location
- Filter by property type
- Price range filtering (min/max)
- Availability filtering
- Real-time results

### 📅 Booking System
- Book available properties
- Select date range
- Automatic price calculation
- Booking status tracking (Pending, Confirmed, Cancelled)
- Cancel bookings

### 📊 Dashboards
- **User Dashboard**: My properties, my bookings, quick actions
- **Admin Dashboard**: Statistics, user management, property approval, booking overview

### 🎨 Modern UI/UX
- Fully responsive design
- Bootstrap 5 styling
- Mobile-first approach
- Smooth animations
- Loading states
- Toast notifications

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit: **http://localhost:5173**

### Demo Accounts

**Admin Account:**
```
Email: admin@rental.com
Password: admin123
```

**User Account:**
```
Email: user@rental.com
Password: user123
```

---

## 📋 Table of Contents

- [Features](#-features)
- [Quick Start](#-quick-start)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Screenshots](#-screenshots)
- [Documentation](#-documentation)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Reference](#-api-reference)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🛠 Tech Stack

### Frontend
- **React 18.3.1** - UI library
- **TypeScript** - Type safety
- **React Router 7.13.0** - Routing
- **Bootstrap 5.3.8** - CSS framework
- **Axios 1.13.6** - HTTP client
- **Lucide React** - Icon library
- **Vite** - Build tool

### Backend (Simulated)
- **LocalStorage API** - Data persistence
- **Mock Services** - Simulated async API calls
- **JWT Simulation** - Token-based auth

### Additional Tools
- **date-fns** - Date formatting
- **ESLint** - Code linting
- **Prettier** - Code formatting

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/       # Reusable components
│   ├── pages/           # Page components
│   ├── services/        # API services (mock)
│   ├── contexts/        # React contexts
│   ├── utils/           # Utilities
│   ├── styles/          # Custom styles
│   ├── routes.tsx       # Router config
│   └── App.tsx          # Main component
└── styles/              # Global styles
```

See [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md) for detailed structure.

---

## 📸 Screenshots

### Home Page
Beautiful landing page with hero section, search bar, and featured properties.

### Property Listing
Browse all available properties with advanced filtering options.

### Property Details
Detailed property view with booking functionality.

### User Dashboard
Manage your properties and bookings in one place.

### Admin Dashboard
Complete admin panel with statistics and management tools.

---

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get started in 5 minutes
- **[PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md)** - Complete documentation
- **[API_ENDPOINTS.md](API_ENDPOINTS.md)** - API reference
- **[FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md)** - Project structure guide

---

## 💻 Installation

### Prerequisites
- Node.js 16+ 
- npm or pnpm

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rental-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

---

## 🎯 Usage

### For Users

1. **Register**: Create a new account
2. **Browse**: View available properties
3. **Search**: Filter properties by location, type, and price
4. **Book**: Select a property and choose dates
5. **List**: Add your own property for rent
6. **Manage**: View and manage your properties and bookings in dashboard

### For Admins

1. **Login**: Use admin credentials
2. **Dashboard**: Access admin dashboard
3. **Approve**: Review and approve pending properties
4. **Manage**: View and manage all users
5. **Monitor**: Track all bookings and activity

---

## 🔌 API Reference

### Authentication

```typescript
// Register
authService.register({ email, password, name })

// Login
authService.login({ email, password })

// Logout
authService.logout()

// Get current user
authService.getCurrentUser()
```

### Properties

```typescript
// Get all properties
propertyService.getAllProperties(filters?)

// Get property by ID
propertyService.getPropertyById(id)

// Create property
propertyService.createProperty(data)

// Update property
propertyService.updateProperty(id, updates)

// Delete property
propertyService.deleteProperty(id)

// Approve property (admin)
propertyService.approveProperty(id)
```

### Bookings

```typescript
// Get bookings
bookingService.getBookingsByUser(userId)

// Create booking
bookingService.createBooking(data)

// Cancel booking
bookingService.cancelBooking(id)
```

See [API_ENDPOINTS.md](API_ENDPOINTS.md) for complete API documentation.

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

Output will be in `/dist` directory.

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop /dist folder to Netlify
```

### Environment Variables

For production with real backend:

```env
VITE_API_URL=https://your-api.com/api
VITE_JWT_SECRET=your-secret-key
```

---

## 🔄 Converting to Real Backend

This application uses localStorage for data persistence. To convert to a real MERN backend:

### 1. Set up Express.js Backend

```bash
mkdir server
cd server
npm init -y
npm install express mongoose bcryptjs jsonwebtoken cors
```

### 2. Create MongoDB Models

```javascript
// models/User.js
// models/Property.js
// models/Booking.js
```

### 3. Implement API Routes

```javascript
// routes/auth.js
// routes/properties.js
// routes/bookings.js
```

### 4. Update Frontend Services

Replace localStorage calls with Axios API calls:

```typescript
// Before (Mock)
const properties = storage.getProperties();

// After (Real API)
const { data } = await axios.get('/api/properties');
```

See [API_ENDPOINTS.md](API_ENDPOINTS.md) for complete backend structure.

---

## 🧪 Testing

### Run Tests

```bash
npm test
```

### Test Coverage

```bash
npm run test:coverage
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- Bootstrap for the UI framework
- React team for the amazing library
- Unsplash for property images
- Lucide for beautiful icons

---

## 📞 Support

For questions or support:
- 📧 Email: support@rentalhub.com
- 💬 Issues: [GitHub Issues](https://github.com/yourusername/rental-hub/issues)
- 📖 Docs: See documentation files

---

## 🗺 Roadmap

### Version 1.1 (Planned)
- [ ] Property favorites/wishlist
- [ ] Property reviews and ratings
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Payment integration

### Version 1.2 (Future)
- [ ] Chat between users and property owners
- [ ] Property comparison feature
- [ ] Advanced analytics
- [ ] Mobile app (React Native)

---

## 📊 Statistics

- **9 Pages** - Complete application flow
- **5 Components** - Reusable UI elements
- **3 Services** - Clean API layer
- **100% TypeScript** - Type safety
- **Fully Responsive** - Mobile-first design
- **2 User Roles** - User & Admin access

---

## 🎓 Learning Resources

This project demonstrates:
- ✅ React Context API for state management
- ✅ React Router for navigation
- ✅ Protected routes and authentication
- ✅ Role-based access control
- ✅ CRUD operations
- ✅ Form validation
- ✅ Responsive design
- ✅ TypeScript usage
- ✅ Service layer pattern
- ✅ Component composition

---

## ⚠️ Important Notes

- This application uses **localStorage** for data persistence as a demonstration
- **Not suitable for production** without implementing proper backend
- No password encryption in current version (use bcrypt in production)
- JWT tokens are simulated (implement proper JWT in production)
- For production use, implement proper backend with MongoDB/PostgreSQL

---

## 🔒 Security

- Passwords should be hashed with bcrypt in production
- Use environment variables for sensitive data
- Implement rate limiting on API endpoints
- Use HTTPS in production
- Validate all user inputs
- Sanitize data before storage

---

## 🌟 Key Highlights

✨ **Ready to Use**: Works immediately with no backend setup  
✨ **Production UI**: Bootstrap 5 with custom styling  
✨ **Type Safe**: Full TypeScript support  
✨ **Scalable**: Easy to convert to real backend  
✨ **Well Documented**: Comprehensive documentation  
✨ **Best Practices**: Clean code and architecture  

---

Made with ❤️ by the RentalHub Team

**Star ⭐ this repo if you found it helpful!**
