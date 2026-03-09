// Utility functions for localStorage operations

export const storage = {
  // Users
  getUsers: () => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  },
  setUsers: (users: any[]) => {
    localStorage.setItem('users', JSON.stringify(users));
  },

  // Properties
  getProperties: () => {
    const properties = localStorage.getItem('properties');
    return properties ? JSON.parse(properties) : [];
  },
  setProperties: (properties: any[]) => {
    localStorage.setItem('properties', JSON.stringify(properties));
  },

  // Bookings
  getBookings: () => {
    const bookings = localStorage.getItem('bookings');
    return bookings ? JSON.parse(bookings) : [];
  },
  setBookings: (bookings: any[]) => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  },

  // Auth Token
  getToken: () => {
    return localStorage.getItem('authToken');
  },
  setToken: (token: string) => {
    localStorage.setItem('authToken', token);
  },
  removeToken: () => {
    localStorage.removeItem('authToken');
  },

  // Current User
  getCurrentUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },
  setCurrentUser: (user: any) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },
  removeCurrentUser: () => {
    localStorage.removeItem('currentUser');
  },

  // Initialize default data
  initializeData: () => {
    // Create default admin user if no users exist
    const users = storage.getUsers();
    if (users.length === 0) {
      const defaultUsers = [
        {
          id: '1',
          email: 'admin@rental.com',
          password: 'admin123', // In real app, this would be hashed
          name: 'Admin User',
          role: 'admin',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          email: 'user@rental.com',
          password: 'user123',
          name: 'John Doe',
          role: 'user',
          createdAt: new Date().toISOString(),
        },
      ];
      storage.setUsers(defaultUsers);
    }

    // Create sample properties if none exist
    const properties = storage.getProperties();
    if (properties.length === 0) {
      const sampleProperties = [
        {
          id: '1',
          title: 'Modern Downtown Apartment',
          location: 'New York, NY',
          price: 2500,
          propertyType: 'Apartment',
          description: 'Beautiful modern apartment in the heart of downtown with stunning city views.',
          images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'],
          amenities: ['WiFi', 'Parking', 'Air Conditioning', 'Gym'],
          bedrooms: 2,
          bathrooms: 2,
          area: 1200,
          available: true,
          status: 'approved',
          ownerId: '2',
          ownerName: 'John Doe',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Cozy Suburban House',
          location: 'Los Angeles, CA',
          price: 3200,
          propertyType: 'House',
          description: 'Spacious family house with a beautiful garden and quiet neighborhood.',
          images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800'],
          amenities: ['WiFi', 'Parking', 'Garden', 'Pet Friendly'],
          bedrooms: 3,
          bathrooms: 2,
          area: 2000,
          available: true,
          status: 'approved',
          ownerId: '2',
          ownerName: 'John Doe',
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          title: 'Luxury Beachfront Villa',
          location: 'Miami, FL',
          price: 5500,
          propertyType: 'Villa',
          description: 'Stunning beachfront villa with private pool and ocean views.',
          images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
          amenities: ['WiFi', 'Pool', 'Beach Access', 'Air Conditioning'],
          bedrooms: 4,
          bathrooms: 3,
          area: 3500,
          available: true,
          status: 'approved',
          ownerId: '2',
          ownerName: 'John Doe',
          createdAt: new Date().toISOString(),
        },
      ];
      storage.setProperties(sampleProperties);
    }
  },
};
