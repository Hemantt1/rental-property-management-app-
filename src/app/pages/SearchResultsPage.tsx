import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { PropertyCard } from '../components/PropertyCard';
import { SearchBar } from '../components/SearchBar';
import { propertyService, Property } from '../services/propertyService';

export const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSearchResults();
  }, [searchParams]);

  const loadSearchResults = async () => {
    setLoading(true);
    try {
      const filters: any = {};
      
      const location = searchParams.get('location');
      const propertyType = searchParams.get('propertyType');
      const minPrice = searchParams.get('minPrice');
      const maxPrice = searchParams.get('maxPrice');

      if (location) filters.location = location;
      if (propertyType) filters.propertyType = propertyType;
      if (minPrice) filters.minPrice = parseInt(minPrice);
      if (maxPrice) filters.maxPrice = parseInt(maxPrice);

      const results = await propertyService.getAllProperties(filters);
      setProperties(results);
    } catch (error) {
      console.error('Error loading search results:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="mb-5">
        <h1 className="mb-4">Search Results</h1>
        <SearchBar />
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : properties.length === 0 ? (
        <div className="text-center py-5">
          <h3 className="text-muted">No properties found</h3>
          <p className="text-muted">Try adjusting your search criteria</p>
        </div>
      ) : (
        <>
          <div className="mb-3">
            <p className="text-muted">
              Found {properties.length} {properties.length === 1 ? 'property' : 'properties'}
            </p>
          </div>
          <div className="row g-4">
            {properties.map((property) => (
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
