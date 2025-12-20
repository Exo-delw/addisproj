import React from "react";
import { Button } from "../../../../components/ui/button";

export const FeaturesSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col items-center gap-[45px] bg-[#faffba] py-[116px] px-4">
      <h2 className="max-w-[792px] bg-[linear-gradient(122deg,rgba(174,134,49,1)_0%,rgba(40,112,90,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-5xl text-center tracking-[-0.25px] leading-[64px]">
        Ready to elevate your business? Let&apos;s build success together!
      </h2>

      <Button className="h-[59px] w-[243px] gap-2.5 px-8 py-[15px] rounded-xl bg-[linear-gradient(131deg,rgba(174,134,49,1)_0%,rgba(40,112,90,1)_100%)] hover:opacity-90 transition-opacity">
        <span className="[font-family:'Lora',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[29.3px] whitespace-nowrap">
          Get in Touch
        </span>
      </Button>
    </section>
  );
};
