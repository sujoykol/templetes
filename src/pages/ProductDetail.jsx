import React, { useState } from 'react';
import Breadcrumb from "../components/Breadcrumb";
import ProductSidebar from '../components/ProductSidebar';
import ProductCard from '../components/ProductCard';
import RealatedProducts from '../components/RealatedProducts';

// Vite Glob Loader to handle local assets safely
const productImages = import.meta.glob('../assets/img/product-*.png', { eager: true });

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Hardcoded main product image or mapped from glob
  const mainProductImg = productImages['../assets/img/product-1.png']?.default;

  // Mock array for Related Products slider/grid area
  const relatedProducts = [
    { id: 2, img: productImages['../assets/img/product-2.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 3, img: productImages['../assets/img/product-3.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 4, img: productImages['../assets/img/product-4.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
  ];

  return (
    <>
      <Breadcrumb />

      <div className="product-detail">
        <div className="container">
          <div className="row">
            
            {/* Middle Content Section (Left Column) */}
            <div className="col-md-9">
              <div className="product-detail-top">
                <div className="row align-items-center">
                  
                  {/* Product Image Box */}
                  <div className="col-md-5">
                    <div className="product-slider-single">
                      <img src={mainProductImg} alt="Product" className="img-fluid border" />
                    </div>
                  </div>

                  {/* Product Vital Info Box */}
                  <div className="col-md-7">
                    <div className="product-content">
                      <div className="title"><h2>Phasellus Gravida</h2></div>
                      <div className="ratting">
                        {[...Array(5)].map((_, i) => <i key={i} className="fa fa-star text-primary"></i>)}
                      </div>
                      <div className="price">
                        <h4>$22 <span>$25</span></h4>
                      </div>
                      <div className="details">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. In condimentum quam ac 
                          tellus dignissim, at dignissim libero tempor. Vivamus Mauris nisl ac erat 
                          bibendum, et finibus felis iaculis.
                        </p>
                      </div>

                      {/* Quantity Utility Controller */}
                      <div className="quantity">
                        <h4>Quantity:</h4>
                        <div className="qty">
                          <button className="btn-minus" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                            <i className="fa fa-minus"></i>
                          </button>
                          <input type="text" value={quantity} readOnly />
                          <button className="btn-plus" onClick={() => setQuantity(q => q + 1)}>
                            <i className="fa fa-plus"></i>
                          </button>
                        </div>
                      </div>

                      {/* Action Call buttons */}
                      <div className="action">
                        <a className="btn" href="#"><i className="fa fa-shopping-cart"></i> Add to Cart</a>
                        <a className="btn" href="#"><i className="fa fa-heart"></i> Wishlist</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Toggled Tabs Review / Specification Box */}
              <div className="row product-detail-bottom mt-5">
                <div className="col-12">
                  <ul className="nav nav-pills justify-content-start border-bottom mb-3">
                    <li className="nav-item">
                      <button className={`nav-link border-0 rounded-0 ${activeTab === 'description' ? 'active' : ''}`} onClick={() => setActiveTab('description')}>Description</button>
                    </li>
                    <li className="nav-item">
                      <button className={`nav-link border-0 rounded-0 ${activeTab === 'specification' ? 'active' : ''}`} onClick={() => setActiveTab('specification')}>Specification</button>
                    </li>
                    <li className="nav-item">
                      <button className={`nav-link border-0 rounded-0 ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>Reviews (1)</button>
                    </li>
                  </ul>

                  <div className="tab-content p-3 border">
                    {activeTab === 'description' && (
                      <div className="tab-pane fade show active">
                        <h4>Product description</h4>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. In condimentum quam ac tellus dignissim, at dignissim libero tempor. Duis convallis ante id id id finibus. Praesent feugiat accumsan nisl, vel finibus leo pulvinar vel.</p>
                      </div>
                    )}
                    {activeTab === 'specification' && (
                      <div className="tab-pane fade show active">
                        <h4>Product specification</h4>
                        <ul>
                          <li>Lorem ipsum dolor sit amet.</li>
                          <li>Consectetur adipiscing elit.</li>
                          <li>Duis convallis ante id finibus.</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'reviews' && (
                      <div className="tab-pane fade show active">
                        <h4>Customer Reviews</h4>
                        <p>1 review for Phasellus Gravida</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Related Products Section Bottom row */}
             <RealatedProducts />

            </div>

          
           
              <ProductSidebar />
           

          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;