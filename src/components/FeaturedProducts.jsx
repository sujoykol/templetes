import SlickSlider from "react-slick";

const Slider = SlickSlider.default || SlickSlider;

// 1. Static Product Data using your exact relative paths
const productsData = [
  {
    id: 1,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-1.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  },
  {
    id: 2,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-2.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  },
  {
    id: 3,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-3.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  },
  {
    id: 4,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-4.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  },
  {
    id: 5,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-5.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  }
];

const FeaturedProducts = () => {
  
  // Helper function to resolve your exact asset path string format
  const getImageUrl = (path) => {
    return new URL(path, import.meta.url).href;
  };

  // 2. Slick Slider Configuration Settings
  const settings = {
    dots: false,            // Hide dot indicators
    infinite: true,         // Infinite looping carousel
    speed: 500,             // Transition animation speed
    slidesToShow: 4,        // Matches 'product-slider-4' from your HTML layout
    slidesToScroll: 1,      // Number of slides to scroll on arrow click
    autoplay: true,         // Automatically cycle through products
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 992,    // Tablets / col-md width
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 576,    // Mobile screens / col-sm width
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="featured-product">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <h3>Featured Product</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec viverra at massa sit amet ultricies. Nullam consequat, mauris non interdum cursus
          </p>
        </div>

        {/* 3. The Slick Slider Component Wrapper */}
        <div className="product-slider product-slider-4">
          <Slider {...settings}>
            {productsData.map((product) => (
              <div key={product.id} className="px-2"> {/* Added slight padding wrapper for element spacing */}
                <div className="product-item">
                  
                  {/* Product Image and Action Items */}
                  <div className="product-image">
                    <a href={product.detailUrl}>
                      <img src={getImageUrl(product.imgSrc)} alt={product.title} className="img-fluid" />
                    </a>
                    <div className="product-action">
                      <a href="#"><i className="fa fa-cart-plus"></i></a>
                      <a href="#"><i className="fa fa-heart"></i></a>
                      <a href="#"><i className="fa fa-search"></i></a>
                    </div>
                  </div>

                  {/* Product Details Content */}
                  <div className="product-content">
                    <div className="title">
                      <a href={product.detailUrl}>{product.title}</a>
                    </div>
                    
                    {/* Star Rating Render Array */}
                    <div className="ratting">
                      {[...Array(product.rating)].map((_, i) => (
                        <i key={i} className="fa fa-star"></i>
                      ))}
                    </div>
                    
                    <div className="price">
                      ${product.price} {product.oldPrice && <span>${product.oldPrice}</span>}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </Slider>
        </div>

      </div>
    </div>
  );
};

export default FeaturedProducts;