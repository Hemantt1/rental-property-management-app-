import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { SearchBar } from '../components/SearchBar';
import { PropertyCard } from '../components/PropertyCard';
import { propertyService, Property } from '../services/propertyService';
import { Home, Shield, Search, TrendingUp } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProperties();
  }, []);

  const loadFeaturedProperties = async () => {
    try {
      const properties = await propertyService.getAllProperties();
      setFeaturedProperties(properties.slice(0, 3));
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        className="py-5"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          minHeight: '500px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-3 fw-bold mb-4">Find Your Perfect Rental Home</h1>
              <p className="lead mb-4">
                Discover amazing properties for rent in your desired location. Easy search, secure
                booking, and trusted listings.
              </p>
              <div className="d-flex gap-3">
                <Link to="/properties" className="btn btn-light btn-lg">
                  Browse Properties
                </Link>
                <Link to="/register" className="btn btn-outline-light btn-lg">
                  List Your Property
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc3Mjk5OTI2MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern House"
                className="img-fluid rounded shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="py-4" style={{ marginTop: '-50px' }}>
        <div className="container">
          <SearchBar />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Why Choose RentalHub?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <div className="mb-3">
                  <Search size={48} className="text-primary" />
                </div>
                <h4>Easy Search</h4>
                <p className="text-muted">
                  Find your perfect rental property with our advanced search and filter options.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <div className="mb-3">
                  <Shield size={48} className="text-primary" />
                </div>
                <h4>Verified Listings</h4>
                <p className="text-muted">
                  All properties are verified by our admin team to ensure quality and authenticity.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <div className="mb-3">
                  <TrendingUp size={48} className="text-primary" />
                </div>
                <h4>Easy Booking</h4>
                <p className="text-muted">
                  Book your rental property in just a few clicks and manage everything online.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Featured Properties</h2>
            <Link to="/properties" className="btn btn-outline-primary">
              View All Properties
            </Link>
          </div>
          
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {featuredProperties.map((property) => (
                <div key={property.id} className="col-md-4">
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="mb-4">Ready to Find Your Dream Rental?</h2>
          <p className="lead mb-4">
            Join thousands of satisfied tenants and property owners on RentalHub
          </p>
          <div className="d-flex gap-3 justify-content-center">
            <Link to="/register" className="btn btn-light btn-lg">
              Get Started
            </Link>
            <Link to="/properties" className="btn btn-outline-light btn-lg">
              Browse Properties
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
