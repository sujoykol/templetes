import React, { useState } from 'react';

const CartCoupon = () => {
  const [coupon, setCoupon] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    // Hook up coupon logic execution framework here
    console.log(`Applying code: ${coupon}`);
  };

  return (
    <div className="coupon p-4 border rounded bg-light">
      <form onSubmit={handleApply} className="d-flex gap-2">
        <input 
          type="text" 
          className="form-control py-2" 
          placeholder="Coupon Code" 
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />
        <button type="submit" className="btn btn-primary px-4 fw-semibold text-nowrap">Apply Code</button>
      </form>
    </div>
  );
};

export default CartCoupon;