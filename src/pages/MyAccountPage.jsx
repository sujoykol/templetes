import React, { useState } from 'react';

const MyAccountPage = () => {
  const [activeTab, setActiveTab] = useState('address'); // Default to address view to inspect the update immediately

  // 1. Address Configurations State Map
  const [addresses, setAddresses] = useState({
    payment: {
      street: '123 Payment Street',
      cityState: 'Los Angeles, CA',
      mobile: '012-345-6789'
    },
    shipping: {
      street: '123 Shipping Street',
      cityState: 'Los Angeles, CA',
      mobile: '012-345-6789'
    }
  });

  // 2. Account Details Context State Form
  const [accountDetails, setAccountDetails] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    address: ''
  });

  // 3. Password Modification Parameters State
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-tachometer-alt' },
    { id: 'orders', label: 'Orders', icon: 'fa-shopping-bag' },
    { id: 'payment', label: 'Payment Method', icon: 'fa-credit-card' },
    { id: 'address', label: 'address', icon: 'fa-map-marker-alt' },
    { id: 'details', label: 'Account Details', icon: 'fa-user' },
    { id: 'logout', label: 'Logout', icon: 'fa-sign-out-alt' },
  ];

  const mockOrders = [
    { id: 1, productName: 'Product Name', date: '01 Jan 2020', price: 22, status: 'Approved' },
    { id: 2, productName: 'Product Name', date: '01 Jan 2020', price: 22, status: 'Approved' },
    { id: 3, productName: 'Product Name', date: '01 Jan 2020', price: 22, status: 'Approved' },
  ];

  // Global State Set Mutation Functions
  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setAccountDetails(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleEditAddress = (type) => {
    console.log(`Trigger address edit panel workflow for: ${type}`);
  };

  const handleTabClick = (tabId) => {
    if (tabId === 'logout') {
      console.log('Execute authentication clearance callback');
      return;
    }
    setActiveTab(tabId);
  };

  return (
    <div className="my-account py-5 bg-white">
      <div className="container">
        <div className="row g-4">
          
          {/* Left Side: Navigation Links */}
          <div className="col-lg-3 col-md-4">
            <div className="nav flex-column rounded border overflow-hidden">
              {navigationItems.map((item) => {
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`nav-link text-start border-bottom px-4 py-3 fw-medium text-capitalize border-0 transition-all ${
                      isSelected 
                        ? 'bg-primary text-white' 
                        : 'bg-light text-secondary hover-primary-light'
                    }`}
                    style={{ borderRadius: 0, outline: 'none', boxShadow: 'none' }}
                  >
                    <i className={`fa ${item.icon} me-3 ${isSelected ? 'text-white' : 'text-primary'}`} style={{ width: '18px' }}></i>
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Tab Displays */}
          <div className="col-lg-9 col-md-8">
            <div className="tab-content p-4 rounded bg-light border h-100 min-vh-50">
              
              {/* Dashboard Content Window View */}
              {activeTab === 'dashboard' && (
                <div className="animate-fade-in">
                  <h3 className="fw-bold text-dark mb-3">Dashboard</h3>
                  <p className="text-secondary lh-lg mb-0" style={{ fontSize: '0.95rem' }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. In condimentum quam ac mi viverra dictum. 
                    In efficitur ipsum diam, at dignissim lorem tempor in. Vivamus tempor hendrerit finibus.
                  </p>
                </div>
              )}

              {/* Orders Historical Records Datatable View */}
              {activeTab === 'orders' && (
                <div className="animate-fade-in">
                  <div className="table-responsive rounded border bg-white">
                    <table className="table table-bordered text-center align-middle mb-0" style={{ fontSize: '0.95rem' }}>
                      <thead className="table-primary text-white">
                        <tr>
                          <th className="py-3 fw-bold border-0 bg-primary" style={{ width: '8%' }}>No</th>
                          <th className="py-3 fw-bold border-0 bg-primary" style={{ width: '32%' }}>Product</th>
                          <th className="py-3 fw-bold border-0 bg-primary" style={{ width: '20%' }}>Date</th>
                          <th className="py-3 fw-bold border-0 bg-primary" style={{ width: '15%' }}>Price</th>
                          <th className="py-3 fw-bold border-0 bg-primary" style={{ width: '15%' }}>Status</th>
                          <th className="py-3 fw-bold border-0 bg-primary" style={{ width: '10%' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockOrders.map((order) => (
                          <tr key={order.id} className="bg-light">
                            <td className="text-secondary py-3 border-light">1</td>
                            <td className="text-secondary py-3 border-light">{order.productName}</td>
                            <td className="text-secondary py-3 border-light">{order.date}</td>
                            <td className="text-secondary py-3 border-light">${order.price}</td>
                            <td className="text-secondary py-3 border-light">{order.status}</td>
                            <td className="py-2 border-light">
                              <button className="btn btn-primary btn-sm px-3 rounded-0 fw-medium">View</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Payment Methods Authentication Profiles Tab View */}
              {activeTab === 'payment' && (
                <div className="animate-fade-in">
                  <h3 className="fw-bold text-dark mb-3">Payment Method</h3>
                  <p className="text-secondary small">Stored transaction profiles update here.</p>
                </div>
              )}

              {/* Address Split Layout Window Block matching image_e1409b.png */}
              {activeTab === 'address' && (
                <div className="animate-fade-in">
                  <h3 className="text-secondary fw-normal mb-4" style={{ fontSize: '1.75rem' }}>Address</h3>
                  <div className="row g-4">
                    
                    {/* Left Column Section: Payment Destination Profile */}
                    <div className="col-md-6">
                      <h4 className="text-secondary fw-normal mb-3" style={{ fontSize: '1.35rem' }}>Payment Address</h4>
                      <p className="text-secondary mb-1" style={{ fontSize: '0.95rem' }}>
                        {addresses.payment.street}, {addresses.payment.cityState}
                      </p>
                      <p className="text-secondary mb-4" style={{ fontSize: '0.95rem' }}>
                        Mobile: {addresses.payment.mobile}
                      </p>
                      <button 
                        onClick={() => handleEditAddress('payment')}
                        className="btn btn-primary rounded-0 px-4 py-2 fw-medium"
                      >
                        Edit Address
                      </button>
                    </div>

                    {/* Right Column Section: Shipping Destination Profile */}
                    <div className="col-md-6">
                      <h4 className="text-secondary fw-normal mb-3" style={{ fontSize: '1.35rem' }}>Shipping Address</h4>
                      <p className="text-secondary mb-1" style={{ fontSize: '0.95rem' }}>
                        {addresses.shipping.street}, {addresses.shipping.cityState}
                      </p>
                      <p className="text-secondary mb-4" style={{ fontSize: '0.95rem' }}>
                        Mobile: {addresses.shipping.mobile}
                      </p>
                      <button 
                        onClick={() => handleEditAddress('shipping')}
                        className="btn btn-primary rounded-0 px-4 py-2 fw-medium"
                      >
                        Edit Address
                      </button>
                    </div>

                  </div>
                </div>
              )}

              {/* Account Details Form Section Field Matrix */}
              {activeTab === 'details' && (
                <div className="animate-fade-in">
                  <form onSubmit={(e) => e.preventDefault()} className="mb-5">
                    <h3 className="text-secondary fw-normal mb-4" style={{ fontSize: '1.75rem' }}>Account Details</h3>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <input type="text" name="firstName" className="form-control rounded-0 bg-white py-2" placeholder="First Name" value={accountDetails.firstName} onChange={handleAccountChange} />
                      </div>
                      <div className="col-md-6">
                        <input type="text" name="lastName" className="form-control rounded-0 bg-white py-2" placeholder="Last Name" value={accountDetails.lastName} onChange={handleAccountChange} />
                      </div>
                      <div className="col-md-6">
                        <input type="text" name="mobile" className="form-control rounded-0 bg-white py-2" placeholder="Mobile" value={accountDetails.mobile} onChange={handleAccountChange} />
                      </div>
                      <div className="col-md-6">
                        <input type="email" name="email" className="form-control rounded-0 bg-white py-2" placeholder="Email" value={accountDetails.email} onChange={handleAccountChange} />
                      </div>
                      <div className="col-12">
                        <input type="text" name="address" className="form-control rounded-0 bg-white py-2" placeholder="Address" value={accountDetails.address} onChange={handleAccountChange} />
                      </div>
                      <div className="col-12 mt-3">
                        <button type="submit" className="btn btn-primary rounded-0 px-4 py-2 fw-medium">Update Account</button>
                      </div>
                    </div>
                  </form>

                  <form onSubmit={(e) => e.preventDefault()}>
                    <h3 className="text-secondary fw-normal mb-4" style={{ fontSize: '1.75rem' }}>Password change</h3>
                    <div className="row g-3">
                      <div className="col-12">
                        <input type="password" name="currentPassword" className="form-control rounded-0 bg-white py-2" placeholder="Current Password" value={passwordData.currentPassword} onChange={handlePasswordChange} />
                      </div>
                      <div className="col-md-6">
                        <input type="password" name="newPassword" className="form-control rounded-0 bg-white py-2" placeholder="New Password" value={passwordData.newPassword} onChange={handlePasswordChange} />
                      </div>
                      <div className="col-md-6">
                        <input type="password" name="confirmPassword" className="form-control rounded-0 bg-white py-2" placeholder="Confirm Password" value={passwordData.confirmPassword} onChange={handlePasswordChange} />
                      </div>
                      <div className="col-12 mt-3">
                        <button type="submit" className="btn btn-primary rounded-0 px-4 py-2 fw-medium">Save Changes</button>
                      </div>
                    </div>
                  </form>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MyAccountPage;