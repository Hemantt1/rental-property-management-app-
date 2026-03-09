import React, { useEffect, useState } from 'react';
import { propertyService, Property } from '../services/propertyService';
import { bookingService, Booking } from '../services/bookingService';
import { storage } from '../utils/localStorage';
import { User } from '../services/authService';
import { Shield, Users, Home, Calendar, CheckCircle, XCircle, Trash2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'properties' | 'users' | 'bookings'>('properties');
  const [properties, setProperties] = useState<Property[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const [allProperties, allBookings] = await Promise.all([
        propertyService.getAllProperties(),
        bookingService.getAllBookings(),
      ]);
      
      setProperties(allProperties);
      setBookings(allBookings);
      setUsers(storage.getUsers());
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveProperty = async (propertyId: string) => {
    try {
      await propertyService.approveProperty(propertyId);
      loadAdminData();
    } catch (error) {
      console.error('Error approving property:', error);
    }
  };

  const handleRejectProperty = async (propertyId: string) => {
    try {
      await propertyService.rejectProperty(propertyId);
      loadAdminData();
    } catch (error) {
      console.error('Error rejecting property:', error);
    }
  };

  const handleDeleteProperty = async (propertyId: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await propertyService.deleteProperty(propertyId);
        loadAdminData();
      } catch (error) {
        console.error('Error deleting property:', error);
      }
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const allUsers = storage.getUsers();
      const updatedUsers = allUsers.filter((u: User) => u.id !== userId);
      storage.setUsers(updatedUsers);
      loadAdminData();
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'approved':
      case 'confirmed':
        return 'bg-success';
      case 'pending':
        return 'bg-warning';
      case 'rejected':
      case 'cancelled':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  const stats = {
    totalUsers: users.length,
    totalProperties: properties.length,
    pendingProperties: properties.filter((p) => p.status === 'pending').length,
    totalBookings: bookings.length,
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
      <div className="mb-4">
        <h1>
          <Shield size={36} style={{ verticalAlign: 'middle' }} className="me-2" />
          Admin Dashboard
        </h1>
        <p className="text-muted">Manage users, properties, and bookings</p>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-0">Total Users</h6>
                  <h2 className="mb-0">{stats.totalUsers}</h2>
                </div>
                <Users size={48} style={{ opacity: 0.3 }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-0">Total Properties</h6>
                  <h2 className="mb-0">{stats.totalProperties}</h2>
                </div>
                <Home size={48} style={{ opacity: 0.3 }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-0">Pending Approval</h6>
                  <h2 className="mb-0">{stats.pendingProperties}</h2>
                </div>
                <CheckCircle size={48} style={{ opacity: 0.3 }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-0">Total Bookings</h6>
                  <h2 className="mb-0">{stats.totalBookings}</h2>
                </div>
                <Calendar size={48} style={{ opacity: 0.3 }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'properties' ? 'active' : ''}`}
            onClick={() => setActiveTab('properties')}
          >
            Properties ({properties.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users ({users.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            Bookings ({bookings.length})
          </button>
        </li>
      </ul>

      {/* Properties Tab */}
      {activeTab === 'properties' && (
        <div className="card">
          <div className="card-body">
            <h5 className="card-title mb-4">All Properties</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Owner</th>
                    <th>Location</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((property) => (
                    <tr key={property.id}>
                      <td>{property.title}</td>
                      <td>{property.ownerName}</td>
                      <td>{property.location}</td>
                      <td>${property.price}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(property.status)}`}>
                          {property.status}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group btn-group-sm" role="group">
                          {property.status === 'pending' && (
                            <>
                              <button
                                className="btn btn-outline-success"
                                onClick={() => handleApproveProperty(property.id)}
                                title="Approve"
                              >
                                <CheckCircle size={16} />
                              </button>
                              <button
                                className="btn btn-outline-danger"
                                onClick={() => handleRejectProperty(property.id)}
                                title="Reject"
                              >
                                <XCircle size={16} />
                              </button>
                            </>
                          )}
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleDeleteProperty(property.id)}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="card">
          <div className="card-body">
            <h5 className="card-title mb-4">All Users</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td>
                        {user.role !== 'admin' && (
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div className="card">
          <div className="card-body">
            <h5 className="card-title mb-4">All Bookings</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>User</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Total Price</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>{booking.propertyTitle}</td>
                      <td>{booking.userName}</td>
                      <td>{new Date(booking.startDate).toLocaleDateString()}</td>
                      <td>{new Date(booking.endDate).toLocaleDateString()}</td>
                      <td className="fw-bold">${booking.totalPrice}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
