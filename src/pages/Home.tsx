import HeroSection from "../components/home/HeroSection";
import PresentationSection from "../components/home/PresentationSection";
import HomeDomainsIntroSection from "../components/home/HomeDomainsIntroSection";
import TestimonialsSection from "../components/home/testimonials/TestimonialsSection";
import CTASection from "../components/home/CTASection";

const Home = () => {
  return (
    <>
      <HeroSection />
      <PresentationSection />
      <HomeDomainsIntroSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
};

export default Home;
