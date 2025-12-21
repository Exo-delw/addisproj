import React from "react";

export const NewsletterSection = (): JSX.Element => {
  return (
    <section className="w-full [font-family:'Poppins',Helvetica] bg-white font-medium text-[40px] tracking-[-0.25px] leading-[64px]">
      <p className="text-transparent">
        <span className="text-[#00000099] tracking-[-0.10px]">
          To provide cutting-edge solutions in&nbsp;&nbsp;business consultancy,
          event management,&nbsp;&nbsp;marketing,&nbsp;&nbsp;
        </span>
        <span className="text-black tracking-[-0.10px]">
          and&nbsp;&nbsp;capacity&nbsp;&nbsp;building;&nbsp;&nbsp;empowering our
          clients to lead, grow, and&nbsp;&nbsp;achieve their vision.
        </span>
      </p>
    </section>
  );
};
