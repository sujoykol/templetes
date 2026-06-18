import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import AddressForm from '../components/AddressForm';
import CheckoutSummary from '../components/CheckoutSummary';
import PaymentMethods from '../components/PaymentMethods';

const mockProducts = [
  { id: 1, name: 'Product Name', price: 11 },
  { id: 2, name: 'Product Name', price: 11 },
  { id: 3, name: 'Product Name', price: 11 },
];

const CheckoutPage = () => {
  const [shippingCost] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState('payment-1');
  const [createAccount, setCreateAccount] = useState(false);
  const [shipToDifferent, setShipToDifferent] = useState(false);

  // Dynamic calculations derived directly from the application data matrix
  const subTotal = mockProducts.reduce((acc, item) => acc + item.price, 0);
  const grandTotal = subTotal + shippingCost;

  const handlePlaceOrder = () => {
    console.log("Order submitted tracking payload configuration:", {
      paymentMethod: selectedPayment,
      createNewUserAccount: createAccount,
      useAlternativeShippingAddress: shipToDifferent
    });
  };

  return (
    <>
      <Breadcrumb />

      <div className="checkout py-5 bg-white">
        <div className="container">
          <div className="row g-4">
            
            {/* Left Column Layout: Core Form Modules */}
            <div className="col-lg-7 col-md-12">
              <AddressForm 
                type="billing"
                title="Billing Address"
                showToggles={true}
                createAccount={createAccount}
                setCreateAccount={setCreateAccount}
                shipToDifferent={shipToDifferent}
                setShipToDifferent={setShipToDifferent}
              />

              {/* Conditional Display Window for Separate Shipping Location Data */}
              {shipToDifferent && (
                <div className="mt-4 pt-4 border-top">
                  <AddressForm 
                    type="shipping"
                    title="Shipping Address"
                    showToggles={false}
                  />
                </div>
              )}
            </div>

            {/* Right Column Layout: Aggregation Summaries & Payment Gates */}
            <div className="col-lg-5 col-md-12">
              <div className="d-flex flex-column gap-4">
                <CheckoutSummary 
                  products={mockProducts}
                  subTotal={subTotal}
                  shippingCost={shippingCost}
                  grandTotal={grandTotal}
                />
                
                <PaymentMethods 
                  selectedPayment={selectedPayment}
                  onPaymentChange={setSelectedPayment}
                  onOrderSubmit={handlePlaceOrder}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;