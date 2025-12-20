import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const valuesData = [
  {
    id: "excellence",
    title: "Excellence",
    description:
      "We deliver high-quality services that exceed expectations and create lasting impact through our commitment to excellence.",
    icon: "/excellence-svgrepo-com-1.svg",
    iconClass: "w-[102.65px] h-[102.65px] rotate-[15.99deg]",
    rotation: "rotate-[-15.99deg]",
    position: "top-[116px] left-[65px]",
  },
  {
    id: "impact",
    title: "Impact",
    description:
      "Making a positive impact is at the core of our values. We are dedicated to creating meaningful change, empowering individuals and organizations to thrive and contribute to a better future.",
    icon: "/application-effect-svgrepo-com-1.svg",
    iconClass: "w-[87.52px] h-[87.52px] rotate-[-20.52deg]",
    rotation: "rotate-[20.52deg]",
    position: "top-[116px] left-[567px]",
  },
  {
    id: "innovation",
    title: "Innovation",
    description:
      "We embrace innovation as a driving force, constantly seeking new solutions and approaches to meet evolving client needs and revolutionize industries.",
    icon: "/idea-svgrepo-com--1--1.svg",
    iconClass: "w-20 h-20",
    rotation: "",
    position: "top-72 left-[308px]",
  },
];

export const GallerySection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f9ffba] py-24">
      <img
        className="absolute top-0 left-6 w-[763px] h-[629px] pointer-events-none"
        alt="Grid layers"
        src="/grid-layers---v1.png"
      />

      <div className="relative max-w-[1167px] mx-auto px-4">
        <div className="relative h-[683px]">
          {valuesData.map((value) => (
            <Card
              key={value.id}
              className={`absolute w-[487px] h-[299px] bg-[#f8ffaa] rounded-2xl border border-solid border-[#ae8631] ${value.rotation} ${value.position}`}
            >
              <CardContent className="flex flex-col items-start gap-[58px] p-4 h-full">
                <img
                  className={`relative ${value.iconClass}`}
                  alt={`${value.title} icon`}
                  src={value.icon}
                />

                <div className="flex flex-col items-start gap-2 w-full">
                  <h3 className="w-full [font-family:'Lora',Helvetica] font-semibold text-black text-3xl tracking-[0] leading-[51px]">
                    {value.title}
                  </h3>

                  <p
                    className={`w-full [font-family:'Inter',Helvetica] font-normal ${value.id === "innovation" ? "text-gray-700" : "text-black"} text-[13px] tracking-[${value.id === "impact" ? "-0.26px" : "0"}] leading-[16.4px]`}
                  >
                    {value.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
