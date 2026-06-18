import HeroSlider from "../components/HeroSlider";
import FeatureSection from "../components/FeatureSection";
import FeaturedProducts from "../components/FeaturedProducts";
import Newsletter from "../components/Newsletter";
import RecentProducts from "../components/RecentProducts";
import CategorySection from "../components/CategorySection";
import BrandSlider from "../components/BrandSection";

function Home() {
  return (
    <>
      <HeroSlider />
      <FeatureSection />
      <CategorySection />
      <FeaturedProducts />
      <Newsletter />
      <RecentProducts />
      <BrandSlider/>
    

      
    </>
  );
}

export default Home;