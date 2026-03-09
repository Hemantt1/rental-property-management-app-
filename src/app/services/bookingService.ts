import { storage } from '../utils/localStorage';
import { authService } from './authService';

export interface Booking {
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

export const bookingService = {
  // Get all bookings
  getAllBookings: async (): Promise<Booking[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const bookings = storage.getBookings();
        resolve(bookings);
      }, 300);
    });
  },

  // Get bookings by user
  getBookingsByUser: async (userId: string): Promise<Booking[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const bookings = storage.getBookings();
        const userBookings = bookings.filter((b: Booking) => b.userId === userId);
        resolve(userBookings);
      }, 300);
    });
  },

  // Get bookings by property
  getBookingsByProperty: async (propertyId: string): Promise<Booking[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const bookings = storage.getBookings();
        const propertyBookings = bookings.filter((b: Booking) => b.propertyId === propertyId);
        resolve(propertyBookings);
      }, 300);
    });
  },

  // Create booking
  createBooking: async (bookingData: {
    propertyId: string;
    propertyTitle: string;
    startDate: string;
    endDate: string;
    totalPrice: number;
  }): Promise<Booking> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = authService.getCurrentUser();
        if (!user) {
          reject(new Error('User not authenticated'));
          return;
        }

        const bookings = storage.getBookings();
        const newBooking: Booking = {
          ...bookingData,
          id: Date.now().toString(),
          userId: user.id,
          userName: user.name,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };

        bookings.push(newBooking);
        storage.setBookings(bookings);

        resolve(newBooking);
      }, 500);
    });
  },

  // Update booking status
  updateBookingStatus: async (id: string, status: 'confirmed' | 'cancelled'): Promise<Booking> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = authService.getCurrentUser();
        if (!user) {
          reject(new Error('User not authenticated'));
          return;
        }

        const bookings = storage.getBookings();
        const index = bookings.findIndex((b: Booking) => b.id === id);

        if (index === -1) {
          reject(new Error('Booking not found'));
          return;
        }

        // Check if user owns the booking or is admin
        if (bookings[index].userId !== user.id && user.role !== 'admin') {
          reject(new Error('Unauthorized'));
          return;
        }

        bookings[index].status = status;
        storage.setBookings(bookings);

        resolve(bookings[index]);
      }, 500);
    });
  },

  // Cancel booking
  cancelBooking: async (id: string): Promise<Booking> => {
    return bookingService.updateBookingStatus(id, 'cancelled');
  },

  // Confirm booking
  confirmBooking: async (id: string): Promise<Booking> => {
    return bookingService.updateBookingStatus(id, 'confirmed');
  },
};
