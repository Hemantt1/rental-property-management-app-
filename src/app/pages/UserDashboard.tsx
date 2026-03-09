import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { propertyService, Property } from '../services/propertyService';
import { bookingService, Booking } from '../services/bookingService';
import { Home, Calendar, Edit, Trash2, XCircle } from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'properties' | 'bookings'>('properties');

  useEffect(() => {
    loadUserData();
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;
    
    try {
      const [userProperties, userBookings] = await Promise.all([
        propertyService.getPropertiesByOwner(user.id),
        bookingService.getBookingsByUser(user.id),
      ]);
      
      setProperties(userProperties);
      setBookings(userBookings);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingService.cancelBooking(bookingId);
        loadUserData();
      } catch (error) {
        console.error('Error cancelling booking:', error);
      }
    }
  };

  const handleDeleteProperty = async (propertyId: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await propertyService.deleteProperty(propertyId);
        loadUserData();
      } catch (error) {
        console.error('Error deleting property:', error);
      }
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-success';
      case 'pending':
        return 'bg-warning';
      case 'rejected':
        return 'bg-danger';
      case 'confirmed':
        return 'bg-success';
      case 'cancelled':
        return 'bg-secondary';
      default:
        return 'bg-secondary';
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col">
          <h1>My Dashboard</h1>
          <p className="text-muted">Welcome back, {user?.name}!</p>
        </div>
        <div className="col-auto">
          <Link to="/add-property" className="btn btn-primary">
            <Home size={18} style={{ verticalAlign: 'middle' }} className="me-2" />
            Add Property
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'properties' ? 'active' : ''}`}
            onClick={() => setActiveTab('properties')}
          >
            My Properties ({properties.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            My Bookings ({bookings.length})
          </button>
        </li>
      </ul>

      {/* Properties Tab */}
      {activeTab === 'properties' && (
        <div>
          {properties.length === 0 ? (
            <div className="alert alert-info">
              <h5>No properties yet</h5>
              <p className="mb-0">
                Start by adding your first property. <Link to="/add-property">Add Property</Link>
              </p>
            </div>
          ) : (
            <div className="row g-4">
              {properties.map((property) => (
                <div key={property.id} className="col-md-6 col-lg-4">
                  <div className="card h-100 shadow-sm">
                    <img
                      src={property.images[0] || 'https://via.placeholder.com/400x300'}
                      className="card-img-top"
                      alt={property.title}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title mb-0">{property.title}</h5>
                        <span className={`badge ${getStatusBadgeClass(property.status)}`}>
                          {property.status}
                        </span>
                      </div>
                      <p className="text-muted small mb-2">{property.location}</p>
                      <p className="text-primary fw-bold mb-3">${property.price}/month</p>
                      <div className="d-flex gap-2">
                        <Link
                          to={`/property/${property.id}`}
                          className="btn btn-sm btn-outline-primary flex-fill"
                        >
                          View
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteProperty(property.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div>
          {bookings.length === 0 ? (
            <div className="alert alert-info">
              <h5>No bookings yet</h5>
              <p className="mb-0">
                Browse available properties and make your first booking.{' '}
                <Link to="/properties">Browse Properties</Link>
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Total Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>{booking.propertyTitle}</td>
                      <td>{new Date(booking.startDate).toLocaleDateString()}</td>
                      <td>{new Date(booking.endDate).toLocaleDateString()}</td>
                      <td className="fw-bold">${booking.totalPrice}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td>
                        {booking.status === 'pending' && (
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleCancelBooking(booking.id)}
                          >
                            <XCircle size={16} style={{ verticalAlign: 'middle' }} className="me-1" />
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
