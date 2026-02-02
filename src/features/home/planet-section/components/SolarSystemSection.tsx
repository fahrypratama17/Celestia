import { StarsBackground } from "@/shared/components/ui/stars-background";
import { Timeline } from "@/shared/components/ui/timeline";
import PlanetJourney from "@/features/home/planet-section/components/PlanetJourney";
import { listPlanet } from "@/features/home/planet-section/data/data";

const SolarSystemSection = () => {
  const timelineData = listPlanet.map((item) => ({
    id: item.id,
    title: item.title,
    content: (
      <PlanetJourney
        title={item.title}
        subtitle={item.subtitle}
        desc={item.desc}
        imgPath={item.imgPath}
      />
    ),
  }));

  return (
    <section id="Solar-System" className="section relative">
      <div className="container min-h-screen">
        <div className="space-y-6">
          <h1 className="title text-center">Our Solar System, Up Close</h1>
          <p className="subtitle text-center">
            Eight planets, countless mysteries. <br />
            Explore the worlds that orbit our Sun — each shaped by distance,
            gravity, and time.
          </p>
          <p className="gradient-clr pt-10 text-center text-2xl italic">
            From scorching Mercury to icy Neptune.
          </p>
          <p className="text-center opacity-80">
            At the center of it all, there is the Sun.
          </p>
          <Timeline data={timelineData} />
        </div>
      </div>
      {/*<StarsBackground />*/}
    </section>
  );
};

export default SolarSystemSection;
