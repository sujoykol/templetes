import SlickSlider from "react-slick";

const Slider = SlickSlider.default || SlickSlider;

// 1. Static Product JSON Data using your exact relative string paths
const recentProductsData = [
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
    id: 4,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-4.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  },
  {
    id: 6,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-6.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  },
  {
    id: 8,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-8.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  },
  {
    id: 9,
    title: "Phasellus Gravida",
    imgSrc: "../assets/img/product-9.png",
    detailUrl: "product-detail.html",
    rating: 5,
    price: 22,
    oldPrice: 25
  }
];

const RecentProducts = () => {
  
  // Helper function to resolve relative image paths dynamically at runtime
  const getImageUrl = (path) => {
    return new URL(path, import.meta.url).href;
  };

  // 2. Slick Slider Responsive Settings Configuration
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4, // Displays 4 columns matching your layout context
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    responsive: [
      {
        breakpoint: 992, // Tablet layout
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 576, // Mobile layout
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="recent-product">
      <div className="container">
        
        {/* Section Header Block */}
        <div className="section-header">
          <h3>Recent Product</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec viverra at massa sit amet ultricies. Nullam consequat, mauris non interdum cursus
          </p>
        </div>

        {/* 3. Responsive Carousels via Slick Component Wrapper */}
        <div className="row align-items-center product-slider product-slider-4">
          <Slider {...settings} className="w-100">
            {recentProductsData.map((product) => (
              <div key={product.id} className="px-2">
                <div className="product-item">
                  
                  {/* Image Display & Action Buttons */}
                  <div className="product-image">
                    <a href={product.detailUrl}>
                      <img src={getImageUrl(product.imgSrc)} alt="Product Image" />
                    </a>
                    <div className="product-action">
                      <a href="#"><i className="fa fa-cart-plus"></i></a>
                      <a href="#"><i className="fa fa-heart"></i></a>
                      <a href="#"><i className="fa fa-search"></i></a>
                    </div>
                  </div>

                  {/* Core Product Content */}
                  <div className="product-content">
                    <div className="title">
                      <a href="#">{product.title}</a>
                    </div>
                    
                    {/* Star Rating Mapping */}
                    <div className="ratting">
                      {[...Array(product.rating)].map((_, i) => (
                        <i key={i} className="fa fa-star"></i>
                      ))}
                    </div>
                    
                    {/* Price Tagging Layout */}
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

export default RecentProducts;