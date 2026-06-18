import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import CartTable from '../components/CartTable';
import CartCoupon from '../components/CartCoupon';
import CartSummary from '../components/CartSummary';

// 💡 FIX: You must declare the asset glob loader at the top of this file
const productImages = import.meta.glob('../assets/img/product-*.png', { eager: true });

const initialCartItems = [
  // Pull the compiled dynamic URL safely from the glob map object
  { id: 1, img: productImages['../assets/img/product-1.png']?.default, name: 'Phasellus Gravida', price: 22, quantity: 1 },
  { id: 2, img: productImages['../assets/img/product-2.png']?.default, name: 'Phasellus Gravida', price: 22, quantity: 1 },
  { id: 3, img: productImages['../assets/img/product-3.png']?.default, name: 'Phasellus Gravida', price: 22, quantity: 1 },
  { id: 4, img: productImages['../assets/img/product-4.png']?.default, name: 'Phasellus Gravida', price: 22, quantity: 1 },
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const shippingCost = 1;

  const updateQuantity = (id, amount) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + amount) } 
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const subTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const grandTotal = subTotal > 0 ? subTotal + shippingCost : 0;

  return (
    <>
      <Breadcrumb />

      <div className="cart-page py-5 bg-white">
        <div className="container">
          <div className="row mb-5">
            <div className="col-md-12">
              <CartTable 
                items={cartItems} 
                onUpdateQuantity={updateQuantity} 
                onRemoveItem={removeItem} 
              />
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <CartCoupon />
            </div>
            <div className="col-md-6">
              <CartSummary 
                subTotal={subTotal} 
                shippingCost={shippingCost} 
                grandTotal={grandTotal} 
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;