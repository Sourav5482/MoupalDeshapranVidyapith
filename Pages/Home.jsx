import Hero from "../src/components/Hero";
import PrincipalSection from "../src/components/PrincipalSection";
import Gallery from "../src/components/Gallery";
import WhyChooseUs from "../src/components/WhyChooseUs";

import Events from "../src/components/Events";

export default function Home() {
  return (
    <>
      <Hero />
      <PrincipalSection />
      <WhyChooseUs />
      <Gallery />
      <Events />
     
    </>
  );
}