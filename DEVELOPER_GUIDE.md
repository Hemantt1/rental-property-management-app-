# 👨‍💻 Developer Guide - RentalHub

Quick reference for developers working on this project.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

**Default URL**: http://localhost:5173

---

## 🔑 Demo Accounts

```
Admin:
  Email: admin@rental.com
  Password: admin123

User:
  Email: user@rental.com
  Password: user123
```

---

## 📂 Key Files to Know

### Core Files
```
/src/app/App.tsx              # Main app component
/src/app/routes.tsx            # Router configuration
/src/app/contexts/AuthContext.tsx  # Auth state management
```

### Services (Mock Backend)
```
/src/app/services/authService.ts      # Authentication
/src/app/services/propertyService.ts  # Property CRUD
/src/app/services/bookingService.ts   # Booking management
/src/app/utils/localStorage.ts        # Data persistence
```

### Components
```
/src/app/components/Layout.tsx        # Main layout
/src/app/components/Navbar.tsx        # Navigation
/src/app/components/PropertyCard.tsx  # Property display
/src/app/components/SearchBar.tsx     # Search form
/src/app/components/ProtectedRoute.tsx # Route protection
```

### Pages
```
/src/app/pages/HomePage.tsx           # Landing
/src/app/pages/LoginPage.tsx          # Login
/src/app/pages/RegisterPage.tsx       # Register
/src/app/pages/PropertiesPage.tsx     # Browse
/src/app/pages/PropertyDetailsPage.tsx # Details
/src/app/pages/AddPropertyPage.tsx    # Create
/src/app/pages/UserDashboard.tsx      # User panel
/src/app/pages/AdminDashboard.tsx     # Admin panel
/src/app/pages/SearchResultsPage.tsx  # Search results
```

---

## 🎯 Common Tasks

### Add a New Page

1. **Create page component**:
   ```tsx
   // /src/app/pages/NewPage.tsx
   import React from 'react';
   
   export const NewPage: React.FC = () => {
     return <div className="container py-5">Content</div>;
   };
   ```

2. **Add route**:
   ```tsx
   // /src/app/routes.tsx
   import { NewPage } from './pages/NewPage';
   
   // In children array:
   {
     path: 'new-page',
     Component: NewPage,
   }
   ```

3. **Add navigation link**:
   ```tsx
   // /src/app/components/Navbar.tsx
   <Link to="/new-page">New Page</Link>
   ```

### Add a New Service Method

```typescript
// /src/app/services/propertyService.ts

export const propertyService = {
  // Existing methods...
  
  // New method
  searchByTitle: async (query: string): Promise<Property[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const properties = storage.getProperties();
        const results = properties.filter(p => 
          p.title.toLowerCase().includes(query.toLowerCase())
        );
        resolve(results);
      }, 300);
    });
  },
};
```

### Add Protected Route

```tsx
// /src/app/routes.tsx
{
  path: 'protected-page',
  element: (
    <ProtectedRoute requireAdmin={false}>
      <NewProtectedPage />
    </ProtectedRoute>
  ),
}
```

### Access Auth State

```tsx
import { useAuth } from '../contexts/AuthContext';

const MyComponent = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please login</div>;
  }
  
  return <div>Welcome, {user?.name}!</div>;
};
```

---

## 🗄️ Data Management

### Read Data

```typescript
import { storage } from '../utils/localStorage';

// Get all users
const users = storage.getUsers();

// Get all properties
const properties = storage.getProperties();

// Get all bookings
const bookings = storage.getBookings();

// Get current user
const currentUser = storage.getCurrentUser();
```

### Write Data

```typescript
// Update users
storage.setUsers(updatedUsers);

// Update properties
storage.setProperties(updatedProperties);

// Update bookings
storage.setBookings(updatedBookings);
```

### Reset Data

```typescript
// Clear all data and reinitialize
localStorage.clear();
storage.initializeData();
```

---

## 🎨 Styling

### Bootstrap Classes

```tsx
// Container
<div className="container py-5">

// Grid
<div className="row g-4">
  <div className="col-md-6 col-lg-4">

// Buttons
<button className="btn btn-primary">
<button className="btn btn-outline-secondary">

// Cards
<div className="card shadow-sm">
  <div className="card-body">
    <h5 className="card-title">
```

### Custom CSS

```tsx
// Add to /src/app/styles/custom.css
.my-custom-class {
  /* Your styles */
}
```

### Icons

```tsx
import { Home, User, Search } from 'lucide-react';

<Home size={24} />
<User className="me-2" />
```

---

## 🔐 Authentication Flow

### Login
```typescript
import { useAuth } from '../contexts/AuthContext';

const { login } = useAuth();
await login(email, password);
```

### Register
```typescript
const { register } = useAuth();
await register(email, password, name);
```

### Logout
```typescript
const { logout } = useAuth();
logout();
```

### Check Auth
```typescript
const { isAuthenticated, isAdmin, user } = useAuth();

if (isAuthenticated) {
  // User is logged in
}

if (isAdmin) {
  // User is admin
}
```

---

## 📡 Service Usage

### Property Service

```typescript
import { propertyService } from '../services/propertyService';

// Get all properties
const properties = await propertyService.getAllProperties();

// Get with filters
const filtered = await propertyService.getAllProperties({
  location: 'New York',
  minPrice: 1000,
  maxPrice: 3000,
});

// Get single property
const property = await propertyService.getPropertyById(id);

// Create property
const newProperty = await propertyService.createProperty({
  title: 'Modern Apartment',
  location: 'NYC',
  price: 2500,
  // ... other fields
});

// Update property
const updated = await propertyService.updateProperty(id, {
  price: 2800,
});

// Delete property
await propertyService.deleteProperty(id);

// Approve (admin)
await propertyService.approveProperty(id);
```

### Booking Service

```typescript
import { bookingService } from '../services/bookingService';

// Get user bookings
const bookings = await bookingService.getBookingsByUser(userId);

// Create booking
const booking = await bookingService.createBooking({
  propertyId: 'prop123',
  propertyTitle: 'Apartment',
  startDate: '2026-04-01',
  endDate: '2026-05-01',
  totalPrice: 2500,
});

// Cancel booking
await bookingService.cancelBooking(bookingId);
```

---

## 🐛 Debugging

### View LocalStorage Data

```javascript
// In browser console
localStorage.getItem('users')
localStorage.getItem('properties')
localStorage.getItem('bookings')
localStorage.getItem('authToken')
localStorage.getItem('currentUser')
```

### Clear LocalStorage

```javascript
// In browser console
localStorage.clear()
// Then refresh page to reinitialize
```

### Check Auth State

```tsx
import { useAuth } from '../contexts/AuthContext';

const DebugAuth = () => {
  const auth = useAuth();
  return <pre>{JSON.stringify(auth.user, null, 2)}</pre>;
};
```

---

## 🧪 Testing

### Test User Flow
1. Register new user
2. Login with credentials
3. Browse properties
4. Add new property
5. Check dashboard for "pending" status
6. Logout
7. Login as admin
8. Approve property
9. Logout
10. Login as user again
11. Check property now "approved"

### Test Admin Flow
1. Login as admin
2. Check dashboard statistics
3. Approve pending property
4. View all users
5. View all bookings
6. Test delete operations

---

## 🔄 Converting to Real Backend

### Step 1: Set Up Express Backend

```bash
mkdir server
cd server
npm init -y
npm install express mongoose bcryptjs jsonwebtoken cors dotenv
```

### Step 2: Create Server Structure

```
server/
├── models/
│   ├── User.js
│   ├── Property.js
│   └── Booking.js
├── routes/
│   ├── auth.js
│   ├── properties.js
│   └── bookings.js
├── middleware/
│   ├── auth.js
│   └── admin.js
├── config/
│   └── db.js
└── server.js
```

### Step 3: Update Frontend Services

```typescript
// Before (Mock)
const properties = storage.getProperties();

// After (Real API)
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;
const { data } = await axios.get(`${API_URL}/properties`);
```

### Step 4: Add Environment Variables

```env
# .env
VITE_API_URL=http://localhost:5000/api
```

---

## 📦 Package Scripts

```json
{
  "dev": "vite",              // Start dev server
  "build": "vite build",      // Build for production
  "preview": "vite preview"   // Preview production build
}
```

---

## 🎨 Component Patterns

### Standard Component Structure

```tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

interface Props {
  title: string;
}

export const MyComponent: React.FC<Props> = ({ title }) => {
  // 1. State
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 2. Hooks
  const { user } = useAuth();
  
  // 3. Effects
  useEffect(() => {
    loadData();
  }, []);
  
  // 4. Functions
  const loadData = async () => {
    // Load data
    setLoading(false);
  };
  
  // 5. Render
  if (loading) return <div>Loading...</div>;
  
  return (
    <div className="container py-5">
      <h1>{title}</h1>
      {/* Content */}
    </div>
  );
};
```

---

## 🔍 TypeScript Types

### Define New Type

```typescript
// In service file or separate types.ts
export interface MyEntity {
  id: string;
  name: string;
  createdAt: string;
}
```

### Use Type in Component

```typescript
import { MyEntity } from '../services/myService';

const [items, setItems] = useState<MyEntity[]>([]);
```

---

## 📝 Best Practices

### ✅ Do's
- Use TypeScript interfaces for all data structures
- Handle loading and error states
- Use async/await for service calls
- Validate forms before submission
- Show user feedback (success/error messages)
- Use protected routes for auth-required pages
- Follow Bootstrap naming conventions
- Keep components small and focused

### ❌ Don'ts
- Don't store sensitive data in localStorage (production)
- Don't skip error handling
- Don't use inline styles (use Bootstrap classes)
- Don't mutate state directly
- Don't forget to handle loading states
- Don't expose passwords in responses
- Don't skip validation

---

## 🚨 Common Issues & Solutions

### Issue: "Module not found"
**Solution**: Check import path and file extension

### Issue: "Cannot read property of undefined"
**Solution**: Add optional chaining (`user?.name`)

### Issue: Data not persisting
**Solution**: Check localStorage is enabled in browser

### Issue: Auth not working
**Solution**: Check token in localStorage

### Issue: Protected route not working
**Solution**: Verify user is logged in and has correct role

---

## 📚 Resources

- [React Docs](https://react.dev)
- [React Router Docs](https://reactrouter.com)
- [Bootstrap Docs](https://getbootstrap.com)
- [TypeScript Docs](https://www.typescriptlang.org)
- [Vite Docs](https://vitejs.dev)

---

## 🎓 Learning Path

1. Understand project structure
2. Study service layer pattern
3. Review authentication flow
4. Examine component composition
5. Practice adding features
6. Learn backend conversion process

---

## 💡 Tips & Tricks

1. **Quick Property**: Use demo accounts for fast testing
2. **Reset Data**: Clear localStorage to start fresh
3. **Debug Auth**: Log `useAuth()` output to console
4. **Test Responsive**: Use browser dev tools device mode
5. **Check Network**: Open dev tools to see "API" calls (simulated)

---

**Happy Coding! 🚀**

For more details, see the full documentation files.
