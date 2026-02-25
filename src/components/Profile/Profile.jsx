import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || 'User',
    email: user?.email || 'user@example.com',
    phone: '+91 9876543210',
    gender: 'Male',
    dateOfBirth: '1995-06-15'
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'Home',
      name: 'John Doe',
      address: '123 Main Street, Near Metro Station',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 9876543210',
      isDefault: true
    },
    {
      id: 2,
      type: 'Office',
      name: 'John Doe',
      address: '456 Tech Park, Building A',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      phone: '+91 9876543210',
      isDefault: false
    }
  ]);

  const [orders] = useState([
    {
      id: 'ORD-ABC123',
      date: '2024-01-15',
      status: 'Delivered',
      items: [
        { name: 'CloudMotion', size: 'M', quantity: 1, price: 2500 }
      ],
      total: 2500,
      paymentMethod: 'Card ending in 4242'
    },
    {
      id: 'ORD-DEF456',
      date: '2024-01-10',
      status: 'Delivered',
      items: [
        { name: 'Nebula Flex', size: 'L', quantity: 1, price: 3300 },
        { name: 'Aether Glide', size: 'M', quantity: 1, price: 4150 }
      ],
      total: 7450,
      paymentMethod: 'UPI'
    },
    {
      id: 'ORD-GHI789',
      date: '2024-01-20',
      status: 'Processing',
      items: [
        { name: 'Solar Flare', size: 'XL', quantity: 1, price: 6650 }
      ],
      total: 6650,
      paymentMethod: 'Cash on Delivery'
    }
  ]);

  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotional: true,
    newsletter: false,
    sms: true
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    // Save to localStorage or API
  };

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'success';
      case 'Processing': return 'warning';
      case 'Shipped': return 'info';
      default: return 'default';
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-cover"></div>
        <div className="profile-info">
          <div className="profile-avatar">
            <span>{profileData.name.charAt(0).toUpperCase()}</span>
          </div>
          <div className="profile-details">
            <h1>{profileData.name}</h1>
            <p>{profileData.email}</p>
          </div>
          <button className="edit-profile-btn" onClick={() => setIsEditing(!isEditing)}>
            <ion-icon name="pencil"></ion-icon>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="profile-tabs">
        <button 
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <ion-icon name="person-outline"></ion-icon>
          Profile
        </button>
        <button 
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <ion-icon name="cube-outline"></ion-icon>
          Orders
        </button>
        <button 
          className={`tab-btn ${activeTab === 'addresses' ? 'active' : ''}`}
          onClick={() => setActiveTab('addresses')}
        >
          <ion-icon name="location-outline"></ion-icon>
          Addresses
        </button>
        <button 
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <ion-icon name="settings-outline"></ion-icon>
          Settings
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'profile' && (
          <div className="profile-section">
            <div className="section-card">
              <h2>Personal Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <label>Full Name</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      name="name" 
                      value={profileData.name} 
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{profileData.name}</span>
                  )}
                </div>
                <div className="info-item">
                  <label>Email Address</label>
                  <span>{profileData.email}</span>
                </div>
                <div className="info-item">
                  <label>Phone Number</label>
                  {isEditing ? (
                    <input 
                      type="tel" 
                      name="phone" 
                      value={profileData.phone} 
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{profileData.phone}</span>
                  )}
                </div>
                <div className="info-item">
                  <label>Gender</label>
                  {isEditing ? (
                    <select name="gender" value={profileData.gender} onChange={handleInputChange}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    <span>{profileData.gender}</span>
                  )}
                </div>
                <div className="info-item">
                  <label>Date of Birth</label>
                  {isEditing ? (
                    <input 
                      type="date" 
                      name="dateOfBirth" 
                      value={profileData.dateOfBirth} 
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{profileData.dateOfBirth}</span>
                  )}
                </div>
              </div>
              {isEditing && (
                <div className="action-buttons">
                  <button className="save-btn" onClick={handleSaveProfile}>
                    <ion-icon name="checkmark"></ion-icon>
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            <div className="section-card">
              <h2>Account Statistics</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <ion-icon name="cube"></ion-icon>
                  <div>
                    <span className="stat-number">{orders.length}</span>
                    <span className="stat-label">Total Orders</span>
                  </div>
                </div>
                <div className="stat-card">
                  <ion-icon name="wallet"></ion-icon>
                  <div>
                    <span className="stat-number">₹{orders.reduce((sum, o) => sum + o.total, 0).toLocaleString('en-IN')}</span>
                    <span className="stat-label">Total Spent</span>
                  </div>
                </div>
                <div className="stat-card">
                  <ion-icon name="location"></ion-icon>
                  <div>
                    <span className="stat-number">{addresses.length}</span>
                    <span className="stat-label">Saved Addresses</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-section">
            <div className="section-card">
              <h2>My Orders</h2>
              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order.id} className="order-card">
                    <div className="order-header">
                      <div className="order-id">
                        <span className="label">Order ID</span>
                        <span className="value">{order.id}</span>
                      </div>
                      <div className="order-date">
                        <span className="label">Date</span>
                        <span className="value">{order.date}</span>
                      </div>
                      <div className={`order-status ${getStatusColor(order.status)}`}>
                        {order.status}
                      </div>
                    </div>
                    <div className="order-items">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="order-item">
                          <span>{item.name} (Size: {item.size}) x {item.quantity}</span>
                          <span>₹{item.price.toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                    </div>
                    <div className="order-footer">
                      <div className="payment-method">
                        <ion-icon name="card"></ion-icon>
                        {order.paymentMethod}
                      </div>
                      <div className="order-total">
                        <span>Total:</span>
                        <span className="total-amount">₹{order.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <div className="order-actions">
                      <button className="view-details-btn">
                        <ion-icon name="eye-outline"></ion-icon>
                        View Details
                      </button>
                      {order.status === 'Delivered' && (
                        <button className="reorder-btn">
                          <ion-icon name="refresh"></ion-icon>
                          Reorder
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'addresses' && (
          <div className="addresses-section">
            <div className="section-card">
              <div className="section-header">
                <h2>Saved Addresses</h2>
                <button className="add-address-btn">
                  <ion-icon name="add"></ion-icon>
                  Add New Address
                </button>
              </div>
              <div className="addresses-grid">
                {addresses.map((addr) => (
                  <div key={addr.id} className={`address-card ${addr.isDefault ? 'default' : ''}`}>
                    <div className="address-header">
                      <span className="address-type">{addr.type}</span>
                      {addr.isDefault && <span className="default-badge">Default</span>}
                    </div>
                    <div className="address-content">
                      <h3>{addr.name}</h3>
                      <p>{addr.address}</p>
                      <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                      <p className="phone">{addr.phone}</p>
                    </div>
                    <div className="address-actions">
                      <button className="edit-btn">
                        <ion-icon name="pencil"></ion-icon>
                        Edit
                      </button>
                      {!addr.isDefault && (
                        <button className="set-default-btn">Set as Default</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-section">
            <div className="section-card">
              <h2>Notification Settings</h2>
              <div className="settings-list">
                <div className="setting-item">
                  <div className="setting-info">
                    <ion-icon name="notifications-outline"></ion-icon>
                    <div>
                      <h3>Order Updates</h3>
                      <p>Get notified about order status changes</p>
                    </div>
                  </div>
                  <label className="toggle">
                    <input 
                      type="checkbox" 
                      checked={notifications.orderUpdates}
                      onChange={() => handleNotificationChange('orderUpdates')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <ion-icon name="pricetag-outline"></ion-icon>
                    <div>
                      <h3>Promotional Offers</h3>
                      <p>Receive deals and discounts</p>
                    </div>
                  </div>
                  <label className="toggle">
                    <input 
                      type="checkbox" 
                      checked={notifications.promotional}
                      onChange={() => handleNotificationChange('promotional')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <ion-icon name="newspaper-outline"></ion-icon>
                    <div>
                      <h3>Newsletter</h3>
                      <p>Subscribe to weekly newsletter</p>
                    </div>
                  </div>
                  <label className="toggle">
                    <input 
                      type="checkbox" 
                      checked={notifications.newsletter}
                      onChange={() => handleNotificationChange('newsletter')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <ion-icon name="chatbubbles-outline"></ion-icon>
                    <div>
                      <h3>SMS Notifications</h3>
                      <p>Receive order updates via SMS</p>
                    </div>
                  </div>
                  <label className="toggle">
                    <input 
                      type="checkbox" 
                      checked={notifications.sms}
                      onChange={() => handleNotificationChange('sms')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>

            <div className="section-card">
              <h2>Account Actions</h2>
              <div className="action-buttons-list">
                <button className="action-btn">
                  <ion-icon name="lock-closed-outline"></ion-icon>
                  Change Password
                </button>
                <button className="action-btn">
                  <ion-icon name="shield-checkmark-outline"></ion-icon>
                  Two-Factor Authentication
                </button>
                <button className="action-btn">
                  <ion-icon name="download-outline"></ion-icon>
                  Download My Data
                </button>
                <button className="action-btn danger" onClick={handleLogout}>
                  <ion-icon name="log-out-outline"></ion-icon>
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
