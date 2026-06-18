import React from 'react';

const Breadcrumb = () => {
  // Helper style to keep Vite default underlines stripped from navigation paths
  const noUnderline = { textDecoration: 'none' };

  return (
    <div className="breadcrumb-wrap">
      <div className="container">
        <ul className="breadcrumb">
          
          {/* Link back to your Root Path "/" */}
          <li className="breadcrumb-item">
            <a href="/" style={noUnderline}>Home</a>
          </li>
          
          {/* Link back to your Products Path "/products" */}
          <li className="breadcrumb-item">
            <a href="/products" style={noUnderline}>Products</a>
          </li>
          
          {/* Active leaf node indicating current page position */}
          <li className="breadcrumb-item active">Product List</li>
          
        </ul>
      </div>
    </div>
  );
};

export default Breadcrumb;