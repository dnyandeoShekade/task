import Header from "../components/common/header";
import PropertyGrid from "../components/homepage/propertyGrid";
import Footer from "../components/common/Footer";
import CategorySlider from "../components/homepage/CategorySlider";
import Properties from "../components/homepage/Properties";

export default function Home() {
  return (
    <div>
      <Header />
      <CategorySlider/>
      <Properties />
      <PropertyGrid />
      <Footer />
    </div>
  );

}