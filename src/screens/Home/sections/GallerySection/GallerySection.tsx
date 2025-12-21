import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const valuesData = [
  {
    id: "excellence",
    title: "Excellence",
    description:
      "We deliver high-quality services that exceed expectations and create lasting impact through our commitment to excellence.",
    icon: "/excellence-svgrepo-com-1.svg",
    iconClass: "w-[102px] h-[102px] rotate-[15deg]",
  },
  {
    id: "impact",
    title: "Impact",
    description:
      "Making a positive impact is at the core of our values. We are dedicated to creating meaningful change, empowering individuals and organizations to thrive and contribute to a better future.",
    icon: "/application-effect-svgrepo-com-1.svg",
    iconClass: "w-[88px] h-[88px] rotate-[-20deg]",
  },
  {
    id: "innovation",
    title: "Innovation",
    description:
      "We embrace innovation as a driving force, constantly seeking new solutions and approaches to meet evolving client needs and revolutionize industries.",
    icon: "/idea-svgrepo-com--1--1.svg",
    iconClass: "w-20 h-20",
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

      <div className="relative max-w-[1200px] mx-auto px-4">
        {/* ROW */}
        <div className="flex justify-between items-stretch gap-8">
          {valuesData.map((value) => (
            <Card
  key={value.id}
  className="
    flex-1
    bg-[#f8ffaa]
    rounded-2xl
    border border-[#ae8631]
    cursor-pointer
    transition-all
    duration-300
    ease-out
    hover:-translate-y-2
    hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]
  "
>

              <CardContent className="flex flex-col gap-10 p-6 h-full">
                <img
                  className={value.iconClass}
                  alt={`${value.title} icon`}
                  src={value.icon}
                />

                <div className="flex flex-col gap-3">
                  <h3 className="[font-family:'Lora',Helvetica] font-semibold text-black text-2xl">
                    {value.title}
                  </h3>

                  <p className="text-sm text-gray-700 leading-relaxed">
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
