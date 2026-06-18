import React from 'react';

const CartSummary = ({ subTotal, shippingCost, grandTotal }) => {
  return (
    <div className="cart-summary p-4 border rounded bg-light">
      <div className="cart-content mb-4">
        <h3 className="fw-bold text-dark border-bottom pb-2 mb-3">Cart Summary</h3>
        <div className="d-flex justify-content-between mb-2">
          <span className="text-secondary">Sub Total</span>
          <span className="fw-semibold">${subTotal}</span>
        </div>
        <div className="d-flex justify-content-between mb-3">
          <span className="text-secondary">Shipping Cost</span>
          <span className="fw-semibold">${shippingCost}</span>
        </div>
        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          <h4 className="fw-bold text-dark mb-0">Grand Total</h4>
          <h4 className="fw-bold text-primary mb-0">${grandTotal}</h4>
        </div>
      </div>
      <div className="d-flex gap-3">
        <button className="btn btn-outline-secondary w-100 py-2 fw-semibold">Update Cart</button>
        <button className="btn btn-primary w-100 py-2 fw-semibold">Checkout</button>
      </div>
    </div>
  );
};

export default CartSummary;