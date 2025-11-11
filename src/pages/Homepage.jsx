// import AboutFlexopack from '../components/ui/AboutFlexopack';
import AboutFlexopack from "../components/ui/AboutFlexopack";
import HeroSection from "../components/ui/HeroSection";
import OurServices from "../components/ui/OurServices";
// import Services from "../components/ui/Services";
import ProductsGallery from "../components/ui/ProductsGallery";
import Testimonials from "../components/ui/Testimonials";
import WhatWeDo from "../components/ui/WhatWeDo";
import WhoWeAre from "../components/ui/WhoWeAre";
import WhyChooseUs from "../components/ui/WhyChooseUs";

export default function Homepage() {
  return (
    <main className="space-y-16">
      <HeroSection />
      <AboutFlexopack />
      <WhatWeDo />
      <WhoWeAre />
      <OurServices />
      {/* <Services /> */}
      <WhyChooseUs />
      <ProductsGallery />
      <Testimonials />
    </main>
  );
}
