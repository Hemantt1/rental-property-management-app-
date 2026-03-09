# RentalHub - Property Rental Management System

A comprehensive full-stack rental property management application built with React, Bootstrap, and simulated backend services.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Structure](#api-structure)
- [Database Schema](#database-schema)
- [Demo Accounts](#demo-accounts)
- [Pages Overview](#pages-overview)

## ✨ Features

### 1. User Authentication
- User registration and login system
- Password validation
- JWT-based authentication (simulated)
- Logout functionality
- Protected routes

### 2. Role-Based Access Control
- **User Role**: Can add properties, book properties, manage their own listings
- **Admin Role**: Can approve/reject properties, delete listings, manage all users

### 3. Property Management
- Add property listings with full details:
  - Title, Location, Price
  - Property Type (Apartment, House, Villa, Studio, Condo)
  - Description
  - Images
  - Amenities (WiFi, Parking, Pool, etc.)
  - Bedrooms, Bathrooms, Area
- CRUD operations for properties
- Property approval system (admin only)
- Property owner can edit/delete their listings

### 4. Property Search & Filter
- Search by location
- Filter by:
  - Property type
  - Price range (min/max)
  - Availability
- Real-time filtering

### 5. Booking System
- Users can book available properties
- Select start and end dates
- Calculate total price
- View booking status (Pending, Confirmed, Cancelled)
- Cancel bookings

### 6. Dashboards

**User Dashboard:**
- My Properties (with status: pending, approved, rejected)
- My Bookings (with ability to cancel)
- Quick actions to add properties

**Admin Dashboard:**
- Statistics cards (Total Users, Properties, Pending Approvals, Bookings)
- Manage all properties (Approve/Reject/Delete)
- Manage all users (View/Delete)
- View all bookings
- Analytics overview

### 7. UI/UX Features
- Fully responsive design (mobile-friendly)
- Bootstrap 5 styling
- Clean navigation bar
- Property cards with images
- Search bar with filters
- Toast notifications
- Loading states
- Empty states with helpful messages
- Hover effects and animations

## 🛠 Tech Stack

### Frontend
- **React 18.3.1** - UI Framework
- **React Router 7.13.0** - Routing with Data Mode
- **Bootstrap 5.3.8** - CSS Framework
- **Axios 1.13.6** - HTTP Client (ready for real API)
- **Lucide React** - Icons

### Backend (Simulated)
- **LocalStorage** - Data persistence
- **Mock Services** - Simulated API calls with async/await
- **JWT Simulation** - Token-based authentication

### Additional Libraries
- **date-fns** - Date formatting
- **TypeScript** - Type safety

## 📁 Project Structure

```
/src
├── /app
│   ├── /components          # Reusable components
│   │   ├── Layout.tsx       # Main layout with navbar and footer
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── PropertyCard.tsx # Property card component
│   │   ├── SearchBar.tsx    # Search and filter component
│   │   └── ProtectedRoute.tsx # Route protection HOC
│   │
│   ├── /pages              # Page components
│   │   ├── HomePage.tsx            # Landing page
│   │   ├── LoginPage.tsx           # Login page
│   │   ├── RegisterPage.tsx        # Registration page
│   │   ├── PropertiesPage.tsx      # Property listing page
│   │   ├── PropertyDetailsPage.tsx # Single property view
│   │   ├── AddPropertyPage.tsx     # Add new property form
│   │   ├── UserDashboard.tsx       # User dashboard
│   │   ├── AdminDashboard.tsx      # Admin dashboard
│   │   └── SearchResultsPage.tsx   # Search results page
│   │
│   ├── /services           # API service layer
│   │   ├── authService.ts      # Authentication services
│   │   ├── propertyService.ts  # Property CRUD operations
│   │   └── bookingService.ts   # Booking operations
│   │
│   ├── /contexts           # React contexts
│   │   └── AuthContext.tsx  # Authentication context
│   │
│   ├── /utils              # Utility functions
│   │   └── localStorage.ts  # LocalStorage helpers
│   │
│   ├── /styles             # Custom styles
│   │   └── custom.css      # Additional styling
│   │
│   ├── routes.tsx          # Router configuration
│   └── App.tsx             # Main app component
│
└── /styles                 # Global styles
    └── theme.css           # Theme variables
```

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm

### Steps

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd rental-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📖 Usage

### Getting Started

1. **First Time Setup**: The app automatically creates sample data on first load:
   - 2 demo users (admin and regular user)
   - 3 sample properties

2. **Login with Demo Accounts**:
   - **Admin**: admin@rental.com / admin123
   - **User**: user@rental.com / user123

3. **Or Register a New Account**:
   - Click "Register" in the navbar
   - Fill in your details
   - New users are created with "user" role by default

### User Workflows

#### As a User:
1. **Browse Properties**: View all available properties on the home page or properties page
2. **Search Properties**: Use search bar to filter by location, type, and price
3. **View Details**: Click on a property card to see full details
4. **Book Property**: Select dates and submit booking request
5. **Add Property**: Click "Add Property" to list your own property (requires approval)
6. **Manage Listings**: View your properties in the dashboard
7. **Track Bookings**: See all your booking requests in the dashboard

#### As an Admin:
1. **Access Admin Dashboard**: Click "Admin" in the navbar
2. **View Statistics**: See overview of users, properties, and bookings
3. **Approve Properties**: Review pending property listings
4. **Manage Users**: View and delete users (except other admins)
5. **Monitor Bookings**: View all booking activity

## 🔌 API Structure

### Authentication Service (`authService.ts`)

```typescript
// Register new user
register(data: RegisterData): Promise<{ user: User; token: string }>

// Login user
login(credentials: LoginCredentials): Promise<{ user: User; token: string }>

// Logout user
logout(): void

// Get current user
getCurrentUser(): User | null

// Check if authenticated
isAuthenticated(): boolean

// Check if admin
isAdmin(): boolean
```

### Property Service (`propertyService.ts`)

```typescript
// Get all properties with optional filters
getAllProperties(filters?: PropertyFilters): Promise<Property[]>

// Get property by ID
getPropertyById(id: string): Promise<Property | null>

// Get properties by owner
getPropertiesByOwner(ownerId: string): Promise<Property[]>

// Create new property
createProperty(propertyData: Partial<Property>): Promise<Property>

// Update property
updateProperty(id: string, updates: Partial<Property>): Promise<Property>

// Delete property
deleteProperty(id: string): Promise<void>

// Approve property (admin only)
approveProperty(id: string): Promise<Property>

// Reject property (admin only)
rejectProperty(id: string): Promise<Property>
```

### Booking Service (`bookingService.ts`)

```typescript
// Get all bookings
getAllBookings(): Promise<Booking[]>

// Get bookings by user
getBookingsByUser(userId: string): Promise<Booking[]>

// Get bookings by property
getBookingsByProperty(propertyId: string): Promise<Booking[]>

// Create booking
createBooking(bookingData: Partial<Booking>): Promise<Booking>

// Update booking status
updateBookingStatus(id: string, status: string): Promise<Booking>

// Cancel booking
cancelBooking(id: string): Promise<Booking>

// Confirm booking
confirmBooking(id: string): Promise<Booking>
```

## 💾 Database Schema

### Users Collection
```typescript
{
  id: string;
  email: string;
  password: string;  // In production, would be hashed with bcrypt
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
}
```

### Properties Collection
```typescript
{
  id: string;
  title: string;
  location: string;
  price: number;
  propertyType: string;
  description: string;
  images: string[];
  amenities: string[];
  bedrooms: number;
  bathrooms: number;
  area: number;
  available: boolean;
  status: 'pending' | 'approved' | 'rejected';
  ownerId: string;
  ownerName: string;
  createdAt: string;
}
```

### Bookings Collection
```typescript
{
  id: string;
  propertyId: string;
  propertyTitle: string;
  userId: string;
  userName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}
```

## 🔐 Demo Accounts

### Admin Account
- **Email**: admin@rental.com
- **Password**: admin123
- **Capabilities**: 
  - Approve/reject property listings
  - Delete any property
  - Manage all users
  - View all bookings
  - Access admin dashboard

### User Account
- **Email**: user@rental.com
- **Password**: user123
- **Capabilities**:
  - Add property listings
  - Book properties
  - Manage own properties
  - View own bookings

## 📱 Pages Overview

### 1. Home Page (`/`)
- Hero section with call-to-action
- Search bar
- Featured properties
- Why choose us section
- Call-to-action footer

### 2. Login Page (`/login`)
- Email and password form
- Demo account credentials displayed
- Link to registration

### 3. Register Page (`/register`)
- Registration form with validation
- Password confirmation
- Link to login

### 4. Properties Page (`/properties`)
- List of all available properties
- Search and filter functionality
- Property cards with images

### 5. Property Details Page (`/property/:id`)
- Full property information
- Image gallery
- Amenities list
- Booking form
- Owner information
- Edit/Delete buttons (for owners)

### 6. Add Property Page (`/add-property`) - Protected
- Comprehensive form for property details
- Image URL input
- Amenities management
- Form validation

### 7. User Dashboard (`/dashboard`) - Protected
- My Properties tab
- My Bookings tab
- Quick actions

### 8. Admin Dashboard (`/admin/dashboard`) - Admin Only
- Statistics cards
- Properties management
- Users management
- Bookings overview

### 9. Search Results Page (`/search`)
- Filtered property listings
- Search bar with active filters
- Results count

## 🔄 Converting to Real Backend

To convert this to use a real MERN backend:

1. **Backend Setup**:
   - Create Express.js server
   - Set up MongoDB connection with Mongoose
   - Implement JWT authentication middleware
   - Use bcryptjs for password hashing

2. **Replace Services**:
   - Update `authService.ts` to use Axios for API calls
   - Update `propertyService.ts` to use real API endpoints
   - Update `bookingService.ts` to use real API endpoints

3. **Example API Call Replacement**:

```typescript
// Current (Mock)
const properties = await propertyService.getAllProperties();

// Real Backend (with Axios)
import axios from 'axios';
const response = await axios.get('http://localhost:5000/api/properties');
const properties = response.data;
```

4. **Environment Variables**:
   - Add `.env` file for API URL
   - Example: `VITE_API_URL=http://localhost:5000/api`

## 🎨 Customization

### Changing Colors
Edit Bootstrap variables or add custom CSS in `/src/app/styles/custom.css`

### Adding New Property Types
Update the property type dropdown in `AddPropertyPage.tsx` and `SearchBar.tsx`

### Modifying Sample Data
Edit the `initializeData()` function in `/src/app/utils/localStorage.ts`

## 🐛 Troubleshooting

### Issue: Data not persisting between sessions
**Solution**: Data is stored in localStorage. Clear your browser cache and reload.

### Issue: Navigation not working
**Solution**: Ensure React Router is properly configured in `routes.tsx`

### Issue: Authentication not working
**Solution**: Check localStorage for `authToken` and `currentUser` keys

## 📄 License

This project is created as a demonstration application.

## 👥 Contributing

This is a demonstration project. For production use, implement proper backend services with security best practices.

---

**Note**: This application uses localStorage for data persistence as a demonstration. In production, replace with a real backend (MongoDB + Express) for security and scalability.
