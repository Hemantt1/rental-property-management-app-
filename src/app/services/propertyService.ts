import { storage } from '../utils/localStorage';
import { authService } from './authService';

export interface Property {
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

export interface PropertyFilters {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: string;
  available?: boolean;
}

export const propertyService = {
  // Get all properties
  getAllProperties: async (filters?: PropertyFilters): Promise<Property[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let properties = storage.getProperties();
        
        // Only show approved properties to non-admin users
        const user = authService.getCurrentUser();
        if (!user || user.role !== 'admin') {
          properties = properties.filter((p: Property) => p.status === 'approved');
        }

        // Apply filters
        if (filters) {
          if (filters.location) {
            properties = properties.filter((p: Property) =>
              p.location.toLowerCase().includes(filters.location!.toLowerCase())
            );
          }
          if (filters.minPrice !== undefined) {
            properties = properties.filter((p: Property) => p.price >= filters.minPrice!);
          }
          if (filters.maxPrice !== undefined) {
            properties = properties.filter((p: Property) => p.price <= filters.maxPrice!);
          }
          if (filters.propertyType) {
            properties = properties.filter(
              (p: Property) => p.propertyType.toLowerCase() === filters.propertyType!.toLowerCase()
            );
          }
          if (filters.available !== undefined) {
            properties = properties.filter((p: Property) => p.available === filters.available);
          }
        }

        resolve(properties);
      }, 300);
    });
  },

  // Get property by ID
  getPropertyById: async (id: string): Promise<Property | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const properties = storage.getProperties();
        const property = properties.find((p: Property) => p.id === id);
        resolve(property || null);
      }, 300);
    });
  },

  // Get properties by owner
  getPropertiesByOwner: async (ownerId: string): Promise<Property[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const properties = storage.getProperties();
        const ownerProperties = properties.filter((p: Property) => p.ownerId === ownerId);
        resolve(ownerProperties);
      }, 300);
    });
  },

  // Create new property
  createProperty: async (propertyData: Omit<Property, 'id' | 'createdAt' | 'ownerId' | 'ownerName' | 'status'>): Promise<Property> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = authService.getCurrentUser();
        if (!user) {
          reject(new Error('User not authenticated'));
          return;
        }

        const properties = storage.getProperties();
        const newProperty: Property = {
          ...propertyData,
          id: Date.now().toString(),
          ownerId: user.id,
          ownerName: user.name,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };

        properties.push(newProperty);
        storage.setProperties(properties);

        resolve(newProperty);
      }, 500);
    });
  },

  // Update property
  updateProperty: async (id: string, updates: Partial<Property>): Promise<Property> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = authService.getCurrentUser();
        if (!user) {
          reject(new Error('User not authenticated'));
          return;
        }

        const properties = storage.getProperties();
        const index = properties.findIndex((p: Property) => p.id === id);

        if (index === -1) {
          reject(new Error('Property not found'));
          return;
        }

        // Check if user owns the property or is admin
        if (properties[index].ownerId !== user.id && user.role !== 'admin') {
          reject(new Error('Unauthorized'));
          return;
        }

        properties[index] = { ...properties[index], ...updates };
        storage.setProperties(properties);

        resolve(properties[index]);
      }, 500);
    });
  },

  // Delete property
  deleteProperty: async (id: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = authService.getCurrentUser();
        if (!user) {
          reject(new Error('User not authenticated'));
          return;
        }

        const properties = storage.getProperties();
        const property = properties.find((p: Property) => p.id === id);

        if (!property) {
          reject(new Error('Property not found'));
          return;
        }

        // Check if user owns the property or is admin
        if (property.ownerId !== user.id && user.role !== 'admin') {
          reject(new Error('Unauthorized'));
          return;
        }

        const updatedProperties = properties.filter((p: Property) => p.id !== id);
        storage.setProperties(updatedProperties);

        resolve();
      }, 500);
    });
  },

  // Approve property (admin only)
  approveProperty: async (id: string): Promise<Property> => {
    return propertyService.updateProperty(id, { status: 'approved' });
  },

  // Reject property (admin only)
  rejectProperty: async (id: string): Promise<Property> => {
    return propertyService.updateProperty(id, { status: 'rejected' });
  },
};
