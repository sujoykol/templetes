import React from 'react';

const ProductSearch = () => {
  return (
    <div className="product-search">
      <input type="text" defaultValue="Search" />
      <button><i className="fa fa-search"></i></button>
    </div>
  );
};

export default ProductSearch;