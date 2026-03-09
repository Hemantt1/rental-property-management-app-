import React, { useEffect, useState } from 'react';
import { PropertyCard } from '../components/PropertyCard';
import { SearchBar } from '../components/SearchBar';
import { propertyService, Property } from '../services/propertyService';

export const PropertiesPage: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      const data = await propertyService.getAllProperties();
      setProperties(data);
      setFilteredProperties(data);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (filters: {
    location: string;
    propertyType: string;
    minPrice: string;
    maxPrice: string;
  }) => {
    let filtered = [...properties];

    if (filters.location) {
      filtered = filtered.filter((p) =>
        p.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.propertyType) {
      filtered = filtered.filter(
        (p) => p.propertyType.toLowerCase() === filters.propertyType.toLowerCase()
      );
    }

    if (filters.minPrice) {
      filtered = filtered.filter((p) => p.price >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter((p) => p.price <= parseInt(filters.maxPrice));
    }

    setFilteredProperties(filtered);
  };

  return (
    <div className="container py-5">
      <div className="mb-5">
        <h1 className="mb-4">Browse Properties</h1>
        <SearchBar onSearch={handleSearch} />
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : filteredProperties.length === 0 ? (
        <div className="text-center py-5">
          <h3 className="text-muted">No properties found</h3>
          <p className="text-muted">Try adjusting your search filters</p>
        </div>
      ) : (
        <>
          <div className="mb-3">
            <p className="text-muted">
              Showing {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'}
            </p>
          </div>
          <div className="row g-4">
            {filteredProperties.map((property) => (
              <div key={property.id} className="col-md-6 col-lg-4">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
