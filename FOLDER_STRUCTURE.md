# 📁 Folder Structure

Complete project structure for RentalHub application.

```
rental-hub/
│
├── public/                          # Public assets
│
├── src/                             # Source code
│   ├── app/                         # Main application folder
│   │   │
│   │   ├── components/              # Reusable React components
│   │   │   ├── Layout.tsx           # Main layout wrapper (Header + Footer)
│   │   │   ├── Navbar.tsx           # Navigation bar component
│   │   │   ├── PropertyCard.tsx     # Property card display component
│   │   │   ├── SearchBar.tsx        # Search and filter component
│   │   │   └── ProtectedRoute.tsx   # Route protection HOC
│   │   │
│   │   ├── pages/                   # Page-level components
│   │   │   ├── HomePage.tsx         # Landing page with hero section
│   │   │   ├── LoginPage.tsx        # User login page
│   │   │   ├── RegisterPage.tsx     # User registration page
│   │   │   ├── PropertiesPage.tsx   # Property listing page
│   │   │   ├── PropertyDetailsPage.tsx  # Single property details
│   │   │   ├── AddPropertyPage.tsx  # Add new property form
│   │   │   ├── UserDashboard.tsx    # User dashboard (my properties & bookings)
│   │   │   ├── AdminDashboard.tsx   # Admin dashboard (manage all)
│   │   │   └── SearchResultsPage.tsx # Search results with filters
│   │   │
│   │   ├── services/                # API service layer (mock backend)
│   │   │   ├── authService.ts       # Authentication operations
│   │   │   │   ├── register()       # Register new user
│   │   │   │   ├── login()          # Login user
│   │   │   │   ├── logout()         # Logout user
│   │   │   │   └── getCurrentUser() # Get current user
│   │   │   │
│   │   │   ├── propertyService.ts   # Property CRUD operations
│   │   │   │   ├── getAllProperties()    # Get all properties
│   │   │   │   ├── getPropertyById()     # Get single property
│   │   │   │   ├── createProperty()      # Create new property
│   │   │   │   ├── updateProperty()      # Update property
│   │   │   │   ├── deleteProperty()      # Delete property
│   │   │   │   ├── approveProperty()     # Approve property (admin)
│   │   │   │   └── rejectProperty()      # Reject property (admin)
│   │   │   │
│   │   │   └── bookingService.ts    # Booking operations
│   │   │       ├── getAllBookings()      # Get all bookings
│   │   │       ├── getBookingsByUser()   # Get user's bookings
│   │   │       ├── createBooking()       # Create new booking
│   │   │       ├── cancelBooking()       # Cancel booking
│   │   │       └── confirmBooking()      # Confirm booking
│   │   │
│   │   ├── contexts/                # React Context providers
│   │   │   └── AuthContext.tsx      # Authentication context
│   │   │       ├── AuthProvider     # Context provider component
│   │   │       └── useAuth()        # Custom hook for auth
│   │   │
│   │   ├── utils/                   # Utility functions
│   │   │   └── localStorage.ts      # LocalStorage helpers
│   │   │       ├── getUsers()       # Get all users
│   │   │       ├── setUsers()       # Save users
│   │   │       ├── getProperties()  # Get all properties
│   │   │       ├── setProperties()  # Save properties
│   │   │       ├── getBookings()    # Get all bookings
│   │   │       ├── setBookings()    # Save bookings
│   │   │       └── initializeData() # Initialize sample data
│   │   │
│   │   ├── styles/                  # Component-specific styles
│   │   │   └── custom.css           # Custom CSS styles
│   │   │
│   │   ├── routes.tsx               # React Router configuration
│   │   └── App.tsx                  # Main App component
│   │
│   └── styles/                      # Global styles
│       ├── theme.css                # Theme variables and tokens
│       └── fonts.css                # Font imports
│
├── node_modules/                    # NPM packages
│
├── package.json                     # Project dependencies
├── package-lock.json                # Locked dependency versions
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript configuration
│
├── PROJECT_DOCUMENTATION.md         # Complete project documentation
├── API_ENDPOINTS.md                 # API endpoints reference
├── QUICK_START.md                   # Quick start guide
├── FOLDER_STRUCTURE.md              # This file
└── README.md                        # Project README

```

---

## 📂 Directory Descriptions

### `/src/app/components/`
**Purpose**: Reusable UI components used across multiple pages

**Files:**
- **Layout.tsx**: Wraps all pages with navbar and footer
- **Navbar.tsx**: Top navigation with user menu and auth status
- **PropertyCard.tsx**: Displays property info in card format
- **SearchBar.tsx**: Search and filter form component
- **ProtectedRoute.tsx**: HOC for route protection based on auth/role

---

### `/src/app/pages/`
**Purpose**: Full page components representing different routes

**Files:**
- **HomePage.tsx**: Landing page with hero, features, and featured properties
- **LoginPage.tsx**: Login form with demo account info
- **RegisterPage.tsx**: Registration form with validation
- **PropertiesPage.tsx**: Browse all properties with search
- **PropertyDetailsPage.tsx**: Detailed view of single property with booking
- **AddPropertyPage.tsx**: Form to submit new property listing
- **UserDashboard.tsx**: User's properties and bookings management
- **AdminDashboard.tsx**: Admin panel with statistics and management
- **SearchResultsPage.tsx**: Filtered search results display

---

### `/src/app/services/`
**Purpose**: Business logic and data operations (mock API layer)

**Files:**
- **authService.ts**: Handles user authentication and authorization
- **propertyService.ts**: CRUD operations for properties
- **bookingService.ts**: Booking creation and management

**Note**: These simulate API calls with async/await. Easy to replace with real API.

---

### `/src/app/contexts/`
**Purpose**: React Context API implementations for global state

**Files:**
- **AuthContext.tsx**: Manages authentication state globally
  - Provides user info
  - Auth status
  - Login/logout functions
  - Admin role check

---

### `/src/app/utils/`
**Purpose**: Helper functions and utilities

**Files:**
- **localStorage.ts**: Abstraction layer for localStorage operations
  - Centralizes data persistence
  - Provides default/sample data
  - Type-safe operations

---

### `/src/app/styles/`
**Purpose**: Component-specific CSS

**Files:**
- **custom.css**: Additional styling for Bootstrap overrides and custom components

---

### `/src/styles/`
**Purpose**: Global application styles

**Files:**
- **theme.css**: CSS custom properties and theme tokens
- **fonts.css**: Font family imports

---

## 🔄 Data Flow

```
User Action
    ↓
Component (pages/)
    ↓
Service (services/)
    ↓
LocalStorage (utils/localStorage.ts)
    ↓
State Update
    ↓
UI Re-render
```

---

## 🎯 Key File Relationships

### Authentication Flow
```
LoginPage.tsx
    → useAuth() (AuthContext.tsx)
        → authService.login() (authService.ts)
            → localStorage (localStorage.ts)
```

### Property Listing Flow
```
PropertiesPage.tsx
    → propertyService.getAllProperties() (propertyService.ts)
        → localStorage.getProperties() (localStorage.ts)
            → PropertyCard.tsx (displays each property)
```

### Routing Flow
```
App.tsx
    → routes.tsx (router config)
        → Layout.tsx (wraps all routes)
            → Page components (rendered in <Outlet />)
```

---

## 📦 Module Organization

### Component Types

**Layout Components**: (`/components/`)
- Shared across multiple pages
- No page-specific logic
- Reusable and composable

**Page Components**: (`/pages/`)
- Route-level components
- Fetch data on mount
- Handle page-specific state

**Service Modules**: (`/services/`)
- Pure functions
- No UI logic
- Return promises
- Easy to test

**Context Providers**: (`/contexts/`)
- Global state management
- Share data across components
- Reduce prop drilling

---

## 🔧 File Naming Conventions

**React Components**:
- PascalCase: `PropertyCard.tsx`
- Default export matches filename

**Services**:
- camelCase: `authService.ts`
- Named exports

**Utils**:
- camelCase: `localStorage.ts`
- Named exports

**Styles**:
- kebab-case: `custom.css`

---

## 📝 Code Organization Best Practices

### Component Structure
```tsx
// 1. Imports
import React from 'react';
import { Link } from 'react-router';

// 2. Interfaces/Types
interface Props {
  // ...
}

// 3. Component
export const ComponentName: React.FC<Props> = ({ props }) => {
  // 4. Hooks
  const [state, setState] = useState();
  
  // 5. Effects
  useEffect(() => {
    // ...
  }, []);
  
  // 6. Handlers
  const handleClick = () => {
    // ...
  };
  
  // 7. Render
  return (
    // JSX
  );
};
```

### Service Structure
```typescript
// 1. Imports
import { storage } from '../utils/localStorage';

// 2. Interfaces
export interface Entity {
  // ...
}

// 3. Service object
export const entityService = {
  methodOne: async () => {
    // ...
  },
  methodTwo: async () => {
    // ...
  },
};
```

---

## 🎨 Styling Approach

**Primary**: Bootstrap 5 classes
```tsx
<div className="container py-5">
  <div className="row g-4">
    <div className="col-md-6">
```

**Custom**: Additional CSS in custom.css
```css
.hover-shadow:hover {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}
```

**Theme**: CSS variables in theme.css
```css
:root {
  --primary: #0d6efd;
}
```

---

## 🚀 Adding New Features

### Add a New Page:

1. Create page component in `/pages/`:
   ```
   /src/app/pages/NewFeaturePage.tsx
   ```

2. Add route in `routes.tsx`:
   ```tsx
   {
     path: 'new-feature',
     Component: NewFeaturePage,
   }
   ```

3. Add navigation link in `Navbar.tsx`:
   ```tsx
   <Link to="/new-feature">New Feature</Link>
   ```

### Add a New Service:

1. Create service file:
   ```
   /src/app/services/newService.ts
   ```

2. Define interfaces and methods:
   ```tsx
   export interface NewEntity {
     // ...
   }
   
   export const newService = {
     create: async () => { },
     read: async () => { },
   };
   ```

3. Use in components:
   ```tsx
   import { newService } from '../services/newService';
   ```

---

## 📚 Further Reading

- **PROJECT_DOCUMENTATION.md**: Complete feature documentation
- **API_ENDPOINTS.md**: Backend API structure
- **QUICK_START.md**: Getting started guide

---

**This structure is designed for scalability and maintainability!** 🎯
