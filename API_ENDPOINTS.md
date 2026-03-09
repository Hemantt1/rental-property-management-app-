# API Endpoints Documentation

This document outlines the API structure that would be implemented in a real Express.js backend.

## Base URL
```
http://localhost:5000/api
```

## Authentication Endpoints

### POST /auth/register
Register a new user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

### POST /auth/login
Login user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

### POST /auth/logout
Logout user (clear token)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### GET /auth/me
Get current user

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

---

## Property Endpoints

### GET /properties
Get all properties (with filters)

**Query Parameters:**
- `location` (optional): Filter by location
- `minPrice` (optional): Minimum price
- `maxPrice` (optional): Maximum price
- `propertyType` (optional): Type of property
- `available` (optional): Availability status

**Example:**
```
GET /properties?location=New+York&minPrice=1000&maxPrice=3000
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "properties": [
    {
      "id": "property_id",
      "title": "Modern Apartment",
      "location": "New York, NY",
      "price": 2500,
      "propertyType": "Apartment",
      "description": "Beautiful apartment...",
      "images": ["url1", "url2"],
      "amenities": ["WiFi", "Parking"],
      "bedrooms": 2,
      "bathrooms": 2,
      "area": 1200,
      "available": true,
      "status": "approved",
      "ownerId": "owner_id",
      "ownerName": "Owner Name",
      "createdAt": "2026-03-09T12:00:00Z"
    }
  ]
}
```

### GET /properties/:id
Get property by ID

**Response:**
```json
{
  "success": true,
  "property": {
    "id": "property_id",
    "title": "Modern Apartment",
    // ... full property details
  }
}
```

### POST /properties
Create new property (Authentication required)

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "title": "Cozy Studio",
  "location": "Los Angeles, CA",
  "price": 1800,
  "propertyType": "Studio",
  "description": "A cozy studio apartment...",
  "images": ["url1"],
  "amenities": ["WiFi", "Air Conditioning"],
  "bedrooms": 1,
  "bathrooms": 1,
  "area": 600,
  "available": true
}
```

**Response:**
```json
{
  "success": true,
  "property": {
    "id": "new_property_id",
    "title": "Cozy Studio",
    "status": "pending",
    // ... full property details
  }
}
```

### PUT /properties/:id
Update property (Owner or Admin only)

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "price": 2000,
  "available": false
}
```

**Response:**
```json
{
  "success": true,
  "property": {
    // ... updated property details
  }
}
```

### DELETE /properties/:id
Delete property (Owner or Admin only)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Property deleted successfully"
}
```

### GET /properties/user/:userId
Get properties by owner

**Response:**
```json
{
  "success": true,
  "properties": [/* array of properties */]
}
```

### PATCH /properties/:id/approve
Approve property (Admin only)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "property": {
    "id": "property_id",
    "status": "approved",
    // ... property details
  }
}
```

### PATCH /properties/:id/reject
Reject property (Admin only)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "property": {
    "id": "property_id",
    "status": "rejected",
    // ... property details
  }
}
```

---

## Booking Endpoints

### GET /bookings
Get all bookings (Admin) or user's bookings (User)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "bookings": [
    {
      "id": "booking_id",
      "propertyId": "property_id",
      "propertyTitle": "Modern Apartment",
      "userId": "user_id",
      "userName": "John Doe",
      "startDate": "2026-04-01",
      "endDate": "2026-05-01",
      "totalPrice": 2500,
      "status": "pending",
      "createdAt": "2026-03-09T12:00:00Z"
    }
  ]
}
```

### GET /bookings/:id
Get booking by ID

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    // ... booking details
  }
}
```

### POST /bookings
Create new booking (Authentication required)

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "propertyId": "property_id",
  "propertyTitle": "Modern Apartment",
  "startDate": "2026-04-01",
  "endDate": "2026-05-01",
  "totalPrice": 2500
}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    "id": "booking_id",
    "status": "pending",
    // ... booking details
  }
}
```

### PATCH /bookings/:id/cancel
Cancel booking

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    "id": "booking_id",
    "status": "cancelled",
    // ... booking details
  }
}
```

### PATCH /bookings/:id/confirm
Confirm booking (Admin or Property Owner)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    "id": "booking_id",
    "status": "confirmed",
    // ... booking details
  }
}
```

### GET /bookings/property/:propertyId
Get bookings for a specific property

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "bookings": [/* array of bookings */]
}
```

---

## User Management Endpoints (Admin Only)

### GET /users
Get all users

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "users": [
    {
      "id": "user_id",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "user",
      "createdAt": "2026-03-09T12:00:00Z"
    }
  ]
}
```

### GET /users/:id
Get user by ID

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "user": {
    // ... user details (no password)
  }
}
```

### DELETE /users/:id
Delete user (Admin only, cannot delete other admins)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

### Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Middleware

### Authentication Middleware
```javascript
// Protects routes requiring authentication
// Verifies JWT token from Authorization header
// Attaches user to request object
```

### Admin Middleware
```javascript
// Protects routes requiring admin role
// Checks if authenticated user has admin role
```

### Validation Middleware
```javascript
// Validates request body against schema
// Returns 400 if validation fails
```

---

## Implementation Notes

### Security
- Passwords hashed with bcryptjs (salt rounds: 10)
- JWT tokens expire in 30 days
- Protected routes require valid JWT token
- CORS enabled for frontend origin

### Rate Limiting
- 100 requests per 15 minutes per IP
- Auth endpoints: 5 requests per 15 minutes per IP

### File Upload (for images)
- Use Multer middleware
- Store images in `/uploads` directory or cloud storage
- Validate file types (jpg, png, webp)
- Max file size: 5MB

### Database Indexes
- Users: email (unique)
- Properties: ownerId, status, location
- Bookings: userId, propertyId, status

---

## Example Express.js Route Structure

```javascript
// server.js
const express = require('express');
const app = express();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/properties', require('./routes/properties'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/users', require('./routes/users'));

// Error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    error: err.message
  });
});
```

---

## Testing with Postman

1. Import endpoints into Postman
2. Create environment variables:
   - `baseUrl`: http://localhost:5000/api
   - `token`: (set after login)
3. Add Authorization header with Bearer token for protected routes
4. Test all CRUD operations

---

**Note**: This is the API structure that should be implemented when converting from the current localStorage-based mock backend to a real Express.js + MongoDB backend.
