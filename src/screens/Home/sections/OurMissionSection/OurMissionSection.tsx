import React from "react";

const missionItems = [
  {
    number: "01",
    text: "Provide a safe and supportive environment for children to learn and grow.",
  },
  {
    number: "02",
    text: "Offer quality education that prepares children for future success.",
  },
  {
    number: "03",
    text: "Foster creativity, critical thinking, and problem-solving skills.",
  },
  {
    number: "04",
    text: "Build strong partnerships with families and the community.",
  },
  {
    number: "05",
    text: "Promote values of respect, responsibility, and compassion.",
  },
];

export const OurMissionSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-11 max-w-[1106px] mx-auto px-4">
        {missionItems.map((item, index) => (
          <div key={index} className="flex gap-9 items-start">
            <div className="[font-family:'Poppins',Helvetica] font-medium text-[#ae8631] text-5xl tracking-[-0.25px] leading-[64px] whitespace-nowrap">
              {item.number}
            </div>
            <img
              className="mt-[6.5px] w-[3px] h-[51px] flex-shrink-0"
              alt="Line"
              src="/line-39.svg"
            />
            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#1b4d2e] text-lg leading-[28px] flex-1">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
