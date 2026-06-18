const ProductSort = () => {
  const noUnderline = { textDecoration: 'none' };

  return (
    <div className="product-short">
      <div className="dropdown">
        <a href="#" className="dropdown-toggle" data-toggle="dropdown" style={noUnderline}>
          Product short by
        </a>
        <div className="dropdown-menu dropdown-menu-right">
          <a href="#" className="dropdown-item" style={noUnderline}>Newest</a>
          <a href="#" className="dropdown-item" style={noUnderline}>Popular</a>
        </div>
      </div>
    </div>
  );
};

export default ProductSort;