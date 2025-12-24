import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Blogs", href: "/blog" },
  { label: "Services", href: "#services" },
];

export const CallToActionSection = (): JSX.Element => {
  return (
    <header className="flex w-full bg-[#064028] items-center justify-between px-12 py-6 relative">
      <img
        className="relative w-[91px] h-[68px] object-cover"
        alt="Image"
        src="/whitelogo.png"
      />

      <nav className="inline-flex items-center gap-[84px] relative flex-[0_0_auto]">
        {navigationLinks.map((link, index) => (
          <Link
            key={index}
            to={link.href}
            className="relative w-fit mt-[-1.00px] [font-family:'Lora',Helvetica] font-normal text-white text-xl tracking-[0] leading-[29.3px] whitespace-nowrap hover:opacity-70 transition-opacity"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Button className="relative w-[178px] h-[60px] bg-[#ae8631] hover:bg-[#ae8631]/90 rounded-xl shadow-[0px_15px_26px_#00000008] [font-family:'Inter',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[29.3px]">
        Contact Us
      </Button>
    </header>
  );
};
