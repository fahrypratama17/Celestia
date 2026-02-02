import { listObservatory } from "@/features/home/observatory-section/data/data";
import Image from "next/image";
import { StarsBackground } from "@/shared/components/ui/stars-background";
import { BackgroundBeams } from "@/shared/components/ui/background-beams";

const ObservatorySection = () => {
  return (
    <section
      id="Observatory"
      className="section bg-backgroundClr-2 relative overflow-hidden"
    >
      <div className="container min-h-screen">
        <div className="relative">
          <div className="w-[70%] space-y-7">
            <h1 className="title">Where Observation Meets Discovery</h1>
            <p className="subtitle pt-0 leading-relaxed lg:pt-6">
              Observatories are humanity’s windows to the universe. <br /> From
              ground-based telescopes to space observatories, they allow us to
              capture light that has traveled millions — even billions — of
              years to reach us.
            </p>
            <ul className="mx-auto w-[90%] space-y-2">
              {listObservatory.map((item, index) => (
                <li key={index} className="subtitle list-decimal px-2">
                  <p>{item}</p>
                </li>
              ))}
            </ul>
            <h2 className="gradient-clr pt-0 text-3xl font-semibold italic opacity-80 lg:pt-16">
              Every photon tells a story.
            </h2>
          </div>
          <div className="relative hidden lg:block">
            <div className="telescope-img absolute right-0 -bottom-50" />
          </div>
        </div>
        <BackgroundBeams className="pointer-events-none opacity-30" />
        <StarsBackground
          starDensity={0.00015}
          className="pointer-events-none"
        />
      </div>
    </section>
  );
};

export default ObservatorySection;
