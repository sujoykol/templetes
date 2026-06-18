import React from 'react';

const AddressForm = ({ 
  type, 
  title, 
  showToggles, 
  createAccount, 
  setCreateAccount, 
  shipToDifferent, 
  setShipToDifferent 
}) => {
  return (
    <div className={`${type}-address p-4 border rounded bg-light`}>
      <h2 className="fw-bold text-dark mb-4">{title}</h2>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">First Name</label>
          <input className="form-control" type="text" placeholder="First Name" />
        </div>
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">Last Name</label>
          <input className="form-control" type="text" placeholder="Last Name" />
        </div>
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">E-mail</label>
          <input className="form-control" type="email" placeholder="E-mail" />
        </div>
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">Mobile No</label>
          <input className="form-control" type="text" placeholder="Mobile No" />
        </div>
        <div className="col-md-12">
          <label className="form-label text-secondary small fw-semibold">Address</label>
          <input className="form-control" type="text" placeholder="Address" />
        </div>
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">Country</label>
          <select className="form-select">
            <option defaultValue="US">United States</option>
            <option value="AF">Afghanistan</option>
            <option value="AL">Albania</option>
            <option value="DZ">Algeria</option>
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">City</label>
          <input className="form-control" type="text" placeholder="City" />
        </div>
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">State</label>
          <input className="form-control" type="text" placeholder="State" />
        </div>
        <div className="col-md-6">
          <label className="form-label text-secondary small fw-semibold">ZIP Code</label>
          <input className="form-control" type="text" placeholder="ZIP Code" />
        </div>

        {/* Conditional Layout Trait Block for State Management Selectors */}
        {showToggles && (
          <div className="col-md-12 d-flex flex-column gap-2 mt-3">
            <div className="form-check">
              <input 
                type="checkbox" 
                className="form-check-input" 
                id="newaccount" 
                checked={createAccount}
                onChange={(e) => setCreateAccount(e.target.checked)}
              />
              <label className="form-check-label fw-medium text-dark" htmlFor="newaccount">Create an account</label>
            </div>
            <div className="form-check">
              <input 
                type="checkbox" 
                className="form-check-input" 
                id="shipto" 
                checked={shipToDifferent}
                onChange={(e) => setShipToDifferent(e.target.checked)}
              />
              <label className="form-check-label fw-medium text-dark" htmlFor="shipto">Ship to different address</label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddressForm;