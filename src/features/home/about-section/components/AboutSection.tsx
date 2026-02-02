import Cta from "@/features/home/about-section/components/Cta";

const AboutSection = () => {
  return (
    <section id="About" className="section relative overflow-hidden">
      <div className="container min-h-screen">
        <div>
          <h1 className="title">Why This Project Exists</h1>
          <p className="subtitle">
            This project was created to bring astronomy closer to everyday
            curiosity. <br />
            Not as complex equations or distant observatories, but as a quiet,
            visual journey through space.
            <br /> We believe the universe should feel understandable — not
            overwhelming — and open to anyone willing to look up and wonder.
          </p>
          <p>Astronomy is not just about stars.</p>
          <p>It’s about perspective.</p>
        </div>
        <Cta />
      </div>
    </section>
  );
};

export default AboutSection;
