import SlickSlider from "react-slick";

const Slider = SlickSlider.default || SlickSlider;

// 1. Static Slider Data using your exact relative paths
const sliderData = [
  { id: 1, imgSrc: "../assets/img/slider-1.jpg" },
  { id: 2, imgSrc: "../assets/img/slider-2.jpg" },
  { id: 3, imgSrc: "../assets/img/slider-3.jpg" }
];

const HomeSlider = () => {
  
  // Helper function to resolve asset paths dynamically
  const getImageUrl = (path) => {
    return new URL(path, import.meta.url).href;
  };

  // 2. Slick Slider Configuration Settings
  const settings = {
    dots: true,             // Enables navigation dots beneath the slider
    infinite: true,         // Loops through slides endlessly
    speed: 700,             // Transition animation speed (ms)
    slidesToShow: 1,        // Shows 1 hero slide at a time
    slidesToScroll: 1,      // Scrolls 1 slide at a time
    autoplay: true,         // Auto-rotates banners automatically
    autoplaySpeed: 4000,    // Time between rotations (4 seconds)
    arrows: true            // Displays next/prev overlay arrows
  };

  return (
    <div className="home-slider">
      <div className="main-slider">
        <Slider {...settings}>
          {sliderData.map((slide) => (
            <div key={slide.id} className="main-slider-item">
              <img src={getImageUrl(slide.imgSrc)} alt="Slider Image" />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default HomeSlider;