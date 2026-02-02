import Navbar from "@/shared/components/Navbar";
import HeroContainer from "@/features/home/hero-section/container/HeroContainer";
import ObservatoryContainer from "@/features/home/observatory-section/container/ObservatoryContainer";
import SolarSystemContainer from "@/features/home/planet-section/container/SolarSystemContainer";
import AboutContainer from "@/features/home/about-section/container/AboutContainer";
import Footer from "@/shared/components/Footer";

const page = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroContainer />
        <ObservatoryContainer />
        <SolarSystemContainer />
        <AboutContainer />
      </main>
      <Footer />
    </>
  );
};

export default page;
