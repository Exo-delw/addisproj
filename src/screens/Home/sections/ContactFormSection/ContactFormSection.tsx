import React from "react";

export const ContactFormSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white flex justify-end px-4 py-8">
      <div className="max-w-[872px] bg-white [font-family:'Poppins',Helvetica] font-medium text-[40px] text-right tracking-[-0.25px] leading-[64px]">
        <span className="text-[#00000099] tracking-[-0.10px]">
          To provide cutting-edge solutions in business consultancy, event
          management, marketing,{" "}
        </span>
        <span className="text-black tracking-[-0.10px]">
          and capacity building; empowering our clients to lead, grow, and
          achieve their vision.
        </span>
      </div>
    </section>
  );
};
