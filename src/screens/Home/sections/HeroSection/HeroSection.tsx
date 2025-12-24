import React from "react";
import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <section id="home" className="relative w-full bg-white rounded-2xl overflow-hidden">
      <div className="absolute inset-0 w-full h-full bg-white pointer-events-none" />

      

      <div className="relative z-10 flex flex-col items-center gap-8 px-4 py-16">
        <div className="flex flex-col w-full max-w-[1080px] items-center gap-4">
          <h1 className="w-full [font-family:'Poppins',Helvetica] font-semibold text-black text-[57px] text-center tracking-[-0.25px] leading-[64px]">
            Empowering Growth.
          </h1>

          <h2 className="w-full text-[#064028] [font-family:'Poppins',Helvetica] font-semibold text-[57px] text-center tracking-[-0.25px] leading-[64px]">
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

        
      </div>
    </section>
  );
};
