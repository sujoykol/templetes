import React from 'react';

const CheckoutSummary = ({ products, subTotal, shippingCost, grandTotal }) => {
  return (
    <div className="checkout-summary p-4 border rounded bg-light">
      <h2 className="fw-bold text-dark mb-4">Cart Total</h2>
      <div className="checkout-content">
        <h3 className="fs-5 fw-bold border-bottom pb-2 mb-3 text-secondary">Products</h3>
        
        {/* Dynamic product iteration wrapper */}
        <div className="mb-3">
          {products.map((item, index) => (
            <div key={index} className="d-flex justify-content-between text-secondary mb-2">
              <span>{item.name}</span>
              <span className="fw-semibold">${item.price}</span>
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-between border-top pt-3 mb-2 text-dark">
          <span>Sub Total</span>
          <span className="fw-bold">${subTotal}</span>
        </div>
        
        <div className="d-flex justify-content-between mb-3 text-dark">
          <span>Shipping Cost</span>
          <span className="fw-bold">${shippingCost}</span>
        </div>

        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          <h4 className="fw-bold text-dark mb-0">Grand Total</h4>
          <h4 className="fw-bold text-primary mb-0">${grandTotal}</h4>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSummary;