import SlickSlider from "react-slick";

const Slider = SlickSlider.default || SlickSlider;

import brand1 from "../assets/img/brand-1.png";
import brand2 from "../assets/img/brand-2.png";
import brand3 from "../assets/img/brand-3.png";
import brand4 from "../assets/img/brand-4.png";
import brand5 from "../assets/img/brand-5.png";
import brand6 from "../assets/img/brand-6.png";

function BrandSection() {
  const brands = [brand1, brand2, brand3, brand4, brand5, brand6];

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div className="brand">
      <div className="container">
        <div className="section-header">
          <h3>Our Brands</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            viverra at massa sit amet ultricies. Nullam consequat, mauris non
            interdum cursus.
          </p>
        </div>

        <Slider className="brand-slider" {...settings}>
          {brands.map((brand, index) => (
            <div key={index} className="brand-item">
              <img src={brand} alt={`Brand ${index + 1}`} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default BrandSection;