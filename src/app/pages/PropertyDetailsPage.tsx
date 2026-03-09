import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { propertyService, Property } from '../services/propertyService';
import { bookingService } from '../services/bookingService';
import { useAuth } from '../contexts/AuthContext';
import { MapPin, Home, Bed, Bath, Square, Calendar, DollarSign, Edit, Trash2 } from 'lucide-react';

export const PropertyDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (id) {
      loadProperty();
    }
  }, [id]);

  const loadProperty = async () => {
    try {
      const data = await propertyService.getPropertyById(id!);
      setProperty(data);
    } catch (error) {
      console.error('Error loading property:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setBookingLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Calculate number of months
      const start = new Date(startDate);
      const end = new Date(endDate);
      const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
      const totalPrice = property!.price * Math.max(1, months);

      await bookingService.createBooking({
        propertyId: property!.id,
        propertyTitle: property!.title,
        startDate,
        endDate,
        totalPrice,
      });

      setMessage({ type: 'success', text: 'Booking request submitted successfully!' });
      setShowBookingForm(false);
      setStartDate('');
      setEndDate('');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error: any) {
      setMessage({ type: 'danger', text: error.message || 'Booking failed' });
    } finally {
      setBookingLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await propertyService.deleteProperty(property!.id);
        navigate('/dashboard');
      } catch (error: any) {
        setMessage({ type: 'danger', text: error.message || 'Failed to delete property' });
      }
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

  if (!property) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">Property not found</div>
      </div>
    );
  }

  const isOwner = user?.id === property.ownerId;

  return (
    <div className="container py-5">
      {message.text && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage({ type: '', text: '' })}
          ></button>
        </div>
      )}

      <div className="row g-4">
        <div className="col-lg-8">
          {/* Image Gallery */}
          <div className="mb-4">
            <img
              src={property.images[0] || 'https://via.placeholder.com/800x500'}
              alt={property.title}
              className="img-fluid rounded shadow"
              style={{ width: '100%', height: '500px', objectFit: 'cover' }}
            />
          </div>

          {/* Property Details */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h1 className="mb-2">{property.title}</h1>
                  <p className="text-muted mb-0">
                    <MapPin size={20} style={{ verticalAlign: 'middle' }} className="me-2" />
                    {property.location}
                  </p>
                </div>
                {isOwner && (
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary btn-sm">
                      <Edit size={16} /> Edit
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={handleDelete}>
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                )}
              </div>

              <div className="d-flex gap-4 mb-4">
                <div>
                  <Bed size={20} style={{ verticalAlign: 'middle' }} className="me-2" />
                  <strong>{property.bedrooms}</strong> Bedrooms
                </div>
                <div>
                  <Bath size={20} style={{ verticalAlign: 'middle' }} className="me-2" />
                  <strong>{property.bathrooms}</strong> Bathrooms
                </div>
                <div>
                  <Square size={20} style={{ verticalAlign: 'middle' }} className="me-2" />
                  <strong>{property.area}</strong> sqft
                </div>
                <div>
                  <Home size={20} style={{ verticalAlign: 'middle' }} className="me-2" />
                  <strong>{property.propertyType}</strong>
                </div>
              </div>

              <hr />

              <h4 className="mb-3">Description</h4>
              <p className="text-muted">{property.description}</p>

              <hr />

              <h4 className="mb-3">Amenities</h4>
              <div className="d-flex flex-wrap gap-2">
                {property.amenities.map((amenity, index) => (
                  <span key={index} className="badge bg-light text-dark border">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          {/* Price and Booking Card */}
          <div className="card shadow-sm sticky-top" style={{ top: '20px' }}>
            <div className="card-body">
              <div className="mb-4">
                <h2 className="text-primary mb-0">${property.price}</h2>
                <small className="text-muted">per month</small>
              </div>

              <div className="mb-3">
                <span
                  className={`badge ${property.available ? 'bg-success' : 'bg-danger'} w-100 p-2`}
                >
                  {property.available ? 'Available' : 'Not Available'}
                </span>
              </div>

              {property.available && !isOwner && (
                <>
                  {!showBookingForm ? (
                    <button
                      className="btn btn-primary w-100 mb-3"
                      onClick={() => setShowBookingForm(true)}
                    >
                      <Calendar size={18} style={{ verticalAlign: 'middle' }} className="me-2" />
                      Book Now
                    </button>
                  ) : (
                    <form onSubmit={handleBooking}>
                      <div className="mb-3">
                        <label className="form-label">Start Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">End Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          min={startDate || new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="btn btn-primary w-100 mb-2"
                        disabled={bookingLoading}
                      >
                        {bookingLoading ? 'Submitting...' : 'Submit Booking Request'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary w-100"
                        onClick={() => setShowBookingForm(false)}
                      >
                        Cancel
                      </button>
                    </form>
                  )}
                </>
              )}

              <hr />

              <div>
                <h6 className="mb-3">Property Owner</h6>
                <p className="text-muted mb-0">{property.ownerName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
