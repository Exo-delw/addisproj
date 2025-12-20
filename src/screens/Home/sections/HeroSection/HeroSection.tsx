import React from "react";
import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f9fcd4] rounded-2xl overflow-hidden">
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(180deg,rgba(250,255,186,1)_0%,rgba(255,255,255,1)_100%)] pointer-events-none" />

      <img
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        alt="Grid"
        src="/grid-1.svg"
      />

      <div className="relative z-10 flex flex-col items-center gap-8 px-4 py-16">
        <div className="flex flex-col w-full max-w-[1080px] items-center gap-4">
          <h1 className="w-full [font-family:'Poppins',Helvetica] font-semibold text-black text-[57px] text-center tracking-[-0.25px] leading-[64px]">
            Empowering Growth.
          </h1>

          <h2 className="w-full bg-[linear-gradient(159deg,rgba(40,112,90,1)_0%,rgba(174,134,49,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-semibold text-transparent text-[57px] text-center tracking-[-0.25px] leading-[64px]">
            Import-Export, consulting, events and more.
          </h2>

          <p className="w-full max-w-[720px] [font-family:'Lora',Helvetica] font-medium text-[#000000cc] text-2xl text-center tracking-[0.15px] leading-6">
            Guiding you toward global growth with personalized consulting and
            innovative business solutions.
          </p>
        </div>

        <div className="inline-flex items-center gap-5">
          <Button className="w-[243px] gap-2.5 px-8 py-[15px] bg-gold rounded-xl hover:bg-gold/90">
            <span className="[font-family:'Lora',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[29.3px] whitespace-nowrap">
              Get in Touch
            </span>
          </Button>

          <Button
            variant="outline"
            className="w-[243px] gap-2.5 px-8 py-[15px] bg-white rounded-xl border border-solid border-[#ae8631] hover:bg-[#ae8631]/10"
          >
            <span className="[font-family:'Lora',Helvetica] font-semibold text-gold text-xl tracking-[0] leading-[29.3px] whitespace-nowrap">
              Explore our Services
            </span>
          </Button>
        </div>

        <div className="w-full max-w-[565px] mt-16 [font-family:'Inter',Helvetica] font-medium text-[#000000b2] text-lg text-justify tracking-[0] leading-[25.8px]">
          We envision a future where education is accessible, technology is
          transformative, manufacturing is sustainable, community services are
          inclusive, and agriculture is prosperous. Join us on this exciting
          journey as we empower businesses, innovate for success, and lead the
          way towards a brighter future.
        </div>
      </div>
    </section>
  );
};
