import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { propertyService } from '../services/propertyService';
import { PlusCircle } from 'lucide-react';

export const AddPropertyPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    propertyType: 'Apartment',
    description: '',
    imageUrl: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    amenities: [] as string[],
    available: true,
  });

  const [amenityInput, setAmenityInput] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleAddAmenity = () => {
    if (amenityInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        amenities: [...prev.amenities, amenityInput.trim()],
      }));
      setAmenityInput('');
    }
  };

  const handleRemoveAmenity = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const propertyData = {
        title: formData.title,
        location: formData.location,
        price: parseFloat(formData.price),
        propertyType: formData.propertyType,
        description: formData.description,
        images: formData.imageUrl ? [formData.imageUrl] : ['https://via.placeholder.com/800x600'],
        amenities: formData.amenities,
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        area: parseInt(formData.area),
        available: formData.available,
      };

      await propertyService.createProperty(propertyData);
      setMessage({ type: 'success', text: 'Property submitted for approval!' });
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error: any) {
      setMessage({ type: 'danger', text: error.message || 'Failed to add property' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-body p-4">
              <div className="mb-4">
                <h2>
                  <PlusCircle size={32} style={{ verticalAlign: 'middle' }} className="me-2" />
                  Add New Property
                </h2>
                <p className="text-muted">
                  Fill in the details below to list your property for rent.
                </p>
              </div>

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

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12">
                    <label htmlFor="title" className="form-label">
                      Property Title *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="location" className="form-label">
                      Location *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="location"
                      name="location"
                      placeholder="City, State"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="propertyType" className="form-label">
                      Property Type *
                    </label>
                    <select
                      className="form-select"
                      id="propertyType"
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      required
                    >
                      <option value="Apartment">Apartment</option>
                      <option value="House">House</option>
                      <option value="Villa">Villa</option>
                      <option value="Studio">Studio</option>
                      <option value="Condo">Condo</option>
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label htmlFor="price" className="form-label">
                      Monthly Rent ($) *
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="price"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      required
                      min="0"
                    />
                  </div>

                  <div className="col-md-4">
                    <label htmlFor="bedrooms" className="form-label">
                      Bedrooms *
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="bedrooms"
                      name="bedrooms"
                      value={formData.bedrooms}
                      onChange={handleChange}
                      required
                      min="0"
                    />
                  </div>

                  <div className="col-md-4">
                    <label htmlFor="bathrooms" className="form-label">
                      Bathrooms *
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="bathrooms"
                      name="bathrooms"
                      value={formData.bathrooms}
                      onChange={handleChange}
                      required
                      min="0"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="area" className="form-label">
                      Area (sqft) *
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      required
                      min="0"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="description" className="form-label">
                      Description *
                    </label>
                    <textarea
                      className="form-control"
                      id="description"
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <label htmlFor="imageUrl" className="form-label">
                      Image URL
                    </label>
                    <input
                      type="url"
                      className="form-control"
                      id="imageUrl"
                      name="imageUrl"
                      placeholder="https://example.com/image.jpg"
                      value={formData.imageUrl}
                      onChange={handleChange}
                    />
                    <small className="text-muted">Leave blank for placeholder image</small>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Amenities</label>
                    <div className="input-group mb-2">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Add amenity"
                        value={amenityInput}
                        onChange={(e) => setAmenityInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddAmenity();
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={handleAddAmenity}
                      >
                        Add
                      </button>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {formData.amenities.map((amenity, index) => (
                        <span key={index} className="badge bg-primary">
                          {amenity}
                          <button
                            type="button"
                            className="btn-close btn-close-white ms-2"
                            style={{ fontSize: '0.65rem' }}
                            onClick={() => handleRemoveAmenity(index)}
                          ></button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="available"
                        name="available"
                        checked={formData.available}
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="available">
                        Property is available for rent
                      </label>
                    </div>
                  </div>

                  <div className="col-12">
                    <hr />
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-100"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Submitting...
                        </>
                      ) : (
                        'Submit Property for Approval'
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
