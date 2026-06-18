import React from 'react';

const ProductCard = ({ imageNum, title, price, oldPrice }) => {
  return (
    <div className="col-lg-4">
      <div className="product-item">
        <div className="product-image">
          <a href="/product-detail">
            {/* Direct injection of the bundled file source link */}
            <img src={imageNum} alt={title} />
          </a>
          <div className="product-action">
            <a href="#"><i className="fa fa-cart-plus"></i></a>
            <a href="#"><i className="fa fa-heart"></i></a>
            <a href="#"><i className="fa fa-search"></i></a>
          </div>
        </div>
        <div className="product-content">
          <div className="title">
            <a href="#" style={{ textDecoration: 'none' }}>{title}</a>
          </div>
          <div className="ratting">
            {[...Array(5)].map((_, i) => <i key={i} className="fa fa-star"></i>)}
          </div>
          <div className="price">
            ${price} <span>${oldPrice}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;