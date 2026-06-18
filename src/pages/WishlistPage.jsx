import React, { useState } from 'react';

// 1. Explicitly import the image assets at the top
import product1 from '../assets/img/product-1.png';

const WishlistPage = () => {
  // 2. Assign the imported module variable directly to your state
  const [wishlistItems, setWishlistItems] = useState([
    { id: 1, name: 'Product Name', price: 22, quantity: 1, imgUrl: product1 },
    { id: 2, name: 'Product Name', price: 22, quantity: 1, imgUrl: product1 },
    { id: 3, name: 'Product Name', price: 22, quantity: 1, imgUrl: product1 },
  ]);

  // Quantity control handlers
  const updateQuantity = (id, delta) => {
    setWishlistItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleAddToCart = (id) => {
    const item = wishlistItems.find(i => i.id === id);
    console.log('Dispatched target item to global checkout basket session:', item);
  };

  const handleRemoveItem = (id) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
    console.log(`Purged unique entity entry from layout database scope: ${id}`);
  };

  return (
    <div className="wishlist-section py-5 bg-white">
      <div className="container">
        <div className="row">
          <div className="col-12">
            
            {/* Wishlist Data Table Container Layer */}
            <div className="table-responsive rounded border bg-white">
              <table className="table table-bordered text-center align-middle mb-0" style={{ fontSize: '0.95rem' }}>
                <thead className="table-primary text-white">
                  <tr>
                    <th className="py-3 fw-bold border-0 bg-primary text-white" style={{ width: '15%' }}>Image</th>
                    <th className="py-3 fw-bold border-0 bg-primary text-white" style={{ width: '25%' }}>Name</th>
                    <th className="py-3 fw-bold border-0 bg-primary text-white" style={{ width: '12%' }}>Price</th>
                    <th className="py-3 fw-bold border-0 bg-primary text-white" style={{ width: '20%' }}>Quantity</th>
                    <th className="py-3 fw-bold border-0 bg-primary text-white" style={{ width: '18%' }}>Add to Cart</th>
                    <th className="py-3 fw-bold border-0 bg-primary text-white" style={{ width: '10%' }}>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {wishlistItems.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-secondary py-5 text-center fw-medium">
                        Your wishlist is currently empty.
                      </td>
                    </tr>
                  ) : (
                    wishlistItems.map((item) => (
                      <tr key={item.id} className="bg-light">
                        {/* Column 1: Image Thumbnail Row Profile */}
                        <td className="py-3 border-light">
                          <img 
                            src={item.imgUrl} 
                            alt={item.name} 
                            className="img-fluid rounded border bg-white"
                            style={{ maxWidth: '65px', height: 'auto', objectFit: 'cover' }}
                          />
                        </td>
                        
                        {/* Column 2: Product Name Label Context Link */}
                        <td className="py-3 border-light fw-medium text-primary">
                          {item.name}
                        </td>
                        
                        {/* Column 3: Fixed Pricing Metric */}
                        <td className="text-secondary py-3 border-light fw-semibold">
                          ${item.price}
                        </td>
                        
                        {/* Column 4: Inline Step Counter Grid Component Row */}
                        <td className="py-3 border-light">
                          <div className="d-flex justify-content-center align-items-center mx-auto" style={{ maxWidth: '130px' }}>
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="btn btn-primary rounded-0 px-2 d-flex align-items-center justify-content-center"
                              style={{ width: '32px', height: '32px' }}
                            >
                              <i className="fa fa-minus small"></i>
                            </button>
                            <input 
                              type="text" 
                              className="form-control text-center bg-secondary-subtle border-0 rounded-0 fw-medium text-secondary" 
                              value={item.quantity} 
                              readOnly 
                              style={{ width: '45px', height: '32px', fontSize: '0.9rem' }}
                            />
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="btn btn-primary rounded-0 px-2 d-flex align-items-center justify-content-center"
                              style={{ width: '32px', height: '32px' }}
                            >
                              <i className="fa fa-plus small"></i>
                            </button>
                          </div>
                        </td>
                        
                        {/* Column 5: Direct Session Add Form Button Context Wrapper */}
                        <td className="py-3 border-light">
                          <button 
                            onClick={() => handleAddToCart(item.id)}
                            className="btn btn-primary rounded-0 px-3 py-2 fw-medium btn-sm"
                            style={{ minWidth: '110px' }}
                          >
                            Add to Cart
                          </button>
                        </td>
                        
                        {/* Column 6: Delete Processing Interactive Vector Node */}
                        <td className="py-3 border-light">
                          <button 
                            onClick={() => handleRemoveItem(item.id)}
                            className="btn btn-primary rounded-0 p-2 d-inline-flex align-items-center justify-content-center btn-sm"
                            style={{ width: '34px', height: '34px' }}
                            title="Remove from Wishlist"
                          >
                            <i className="fa fa-trash-alt"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;