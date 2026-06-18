import React from 'react';

const ProductPagination = () => {
  const noUnderline = { textDecoration: 'none' };

  return (
    <div className="col-lg-12">
      <nav aria-label="Page navigation example">
        <ul className="pagination justify-content-center">
          <li className="page-item disabled">
            <a className="page-link" href="#" tabIndex="-1" style={noUnderline}>Previous</a>
          </li>
          <li className="page-item active">
            <a className="page-link" href="#" style={noUnderline}>1</a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#" style={noUnderline}>2</a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#" style={noUnderline}>3</a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#" style={noUnderline}>Next</a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default ProductPagination;