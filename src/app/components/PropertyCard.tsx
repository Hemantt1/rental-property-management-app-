import React from 'react';
import { Link } from 'react-router';
import { Property } from '../services/propertyService';
import { MapPin, Home, Bed, Bath, Square } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="card h-100 shadow-sm hover-shadow transition">
      <div style={{ position: 'relative', height: '250px', overflow: 'hidden' }}>
        <img
          src={property.images[0] || 'https://via.placeholder.com/400x300'}
          className="card-img-top"
          alt={property.title}
          style={{ height: '100%', objectFit: 'cover' }}
        />
        <span
          className={`badge position-absolute top-0 end-0 m-2 ${
            property.available ? 'bg-success' : 'bg-danger'
          }`}
        >
          {property.available ? 'Available' : 'Not Available'}
        </span>
        {property.status === 'pending' && (
          <span className="badge bg-warning position-absolute top-0 start-0 m-2">
            Pending Approval
          </span>
        )}
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{property.title}</h5>
        <p className="text-muted mb-2">
          <MapPin size={16} style={{ verticalAlign: 'middle' }} className="me-1" />
          {property.location}
        </p>
        <p className="card-text text-truncate" style={{ minHeight: '48px' }}>
          {property.description}
        </p>
        <div className="d-flex justify-content-between text-muted small mb-3">
          <span>
            <Bed size={16} style={{ verticalAlign: 'middle' }} /> {property.bedrooms} Beds
          </span>
          <span>
            <Bath size={16} style={{ verticalAlign: 'middle' }} /> {property.bathrooms} Baths
          </span>
          <span>
            <Square size={16} style={{ verticalAlign: 'middle' }} /> {property.area} sqft
          </span>
        </div>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <div>
            <h4 className="text-primary mb-0">${property.price}</h4>
            <small className="text-muted">per month</small>
          </div>
          <Link to={`/property/${property.id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};
