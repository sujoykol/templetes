import React from 'react';
import Breadcrumb from "../components/Breadcrumb";
import ProductSearch from '../components/ProductSearch';
import ProductSort from '../components/ProductSort';
import ProductCard from '../components/ProductCard';
import ProductPagination from '../components/ProductPagination';
import ProductSidebar from '../components/ProductSidebar';

// Fast-load all product images inside the asset folder securely
const productImages = import.meta.glob('../assets/img/product-*.png', { eager: true });

const ProductList = () => {
  // Map values natively to Vite's resolved asset bundles
  const productsData = [
    { id: 1, img: productImages['../assets/img/product-1.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 2, img: productImages['../assets/img/product-2.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 3, img: productImages['../assets/img/product-3.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 4, img: productImages['../assets/img/product-4.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 5, img: productImages['../assets/img/product-5.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 6, img: productImages['../assets/img/product-6.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 7, img: productImages['../assets/img/product-7.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 8, img: productImages['../assets/img/product-8.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
    { id: 9, img: productImages['../assets/img/product-9.png']?.default, title: 'Phasellus Gravida', price: 22, oldPrice: 25 },
  ];

  return (
    <>
      <Breadcrumb />
      
      <div className="product-view">
        <div className="container">
          <div className="row">
            
            <div className="col-md-9">
              <div className="row">
                
                <div className="col-lg-12">
                  <div className="row">
                    <div className="col-md-8">
                      <ProductSearch />
                    </div>
                    <div className="col-md-4">
                      <ProductSort />
                    </div>
                  </div>
                </div>

                {productsData.map((product) => (
                  <ProductCard
                    key={product.id}
                    imageNum={product.img} // Sends the parsed, compiled asset URL straight to the card
                    title={product.title}
                    price={product.price}
                    oldPrice={product.oldPrice}
                  />
                ))}

                <ProductPagination />

              </div>
            </div>

            <ProductSidebar />

          </div>
        </div>
      </div>
    </>
  );
};

export default ProductList;