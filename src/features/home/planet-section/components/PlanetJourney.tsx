import React from "react";
import { planetProps } from "@/shared/types/types";
import Image from "next/image";

const PlanetJourney = ({ title, subtitle, desc, imgPath }: planetProps) => {
  return (
    <div className="rounded-lg border">
      <div className="flex gap-10 rounded-lg p-10">
        <div className="flex items-center justify-center">
          <Image src={imgPath} alt={title} width={150} height={150} />
        </div>
        <div className="space-y-6">
          <h2 className="subtitle text-2xl font-semibold">{subtitle}</h2>
          <p className="">{desc}</p>
        </div>
      </div>
    </div>
  );
};

export default PlanetJourney;
