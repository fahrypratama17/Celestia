import Button from "@/shared/components/Button";
import Image from "next/image";
import { StarsBackground } from "@/shared/components/ui/stars-background";
import { ShootingStars } from "@/shared/components/ui/shooting-stars";

const HeroSection = () => {
  return (
    <section id="Hero" className="home overflow-hidden">
      <div className="container flex min-h-screen flex-col items-center justify-center md:flex-row">
        <div className="my-auto">
          <div className="w-full lg:max-w-3/4">
            <div className="space-y-7">
              <h1 className="title">
                Explore the Universe, One Orbit at a Time
              </h1>
              <p className="subtitle">
                A digital gateway to the cosmos — discover planets,
                observatories, and celestial wonders through science, data, and
                curiosity.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 pt-6">
            <Button
              text={"Start Exploring"}
              icon={"/assets/rocket.svg"}
              className={"primary-btn flex items-center gap-4 rounded-lg"}
            />
            <Button
              text={"Learn How It Works"}
              icon={"/assets/book.svg"}
              className={"secondary-btn flex items-center gap-4 rounded-lg"}
            />
          </div>
        </div>

        <div>
          <Image
            src={"/assets/Earth1.png"}
            alt={"Earth"}
            width={600}
            height={600}
            className="transition-transform duration-500 hover:scale-110"
          />
        </div>
      </div>
      <StarsBackground />
      <ShootingStars />
    </section>
  );
};

export default HeroSection;
