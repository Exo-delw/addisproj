import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { CallToActionSection } from "./sections/CallToActionSection";
import { ContactFormSection } from "./sections/ContactFormSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { GallerySection } from "./sections/GallerySection";
import { HeroSection } from "./sections/HeroSection";
import { NewsletterSection } from "./sections/NewsletterSection";
import { OurMissionSection } from "./sections/OurMissionSection";
import { PartnersSection } from "./sections/PartnersSection";
import { TeamMembersSection } from "./sections/TeamMembersSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

const partnerLogos = [
  {
    src: "/photo-5-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[200.92px]",
    height: "h-[112.89px]",
    alt: "Partner logo 1",
  },
  {
    src: "/photo-6-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[151.19px]",
    height: "h-[151.19px]",
    alt: "Partner logo 2",
  },
  {
    src: "/photo-7-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[200.92px]",
    height: "h-[112.89px]",
    alt: "Partner logo 3",
  },
  {
    src: "/photo-8-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[145.14px]",
    height: "h-[156.57px]",
    alt: "Partner logo 4",
  },
  {
    src: "/photo-1-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[150.52px]",
    height: "h-[151.19px]",
    alt: "Partner logo 5",
  },
  {
    src: "/photo-2-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[143.8px]",
    height: "h-[158.58px]",
    alt: "Partner logo 6",
  },
  {
    src: "/photo-4-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[124.98px]",
    height: "h-[76.6px]",
    alt: "Partner logo 7",
  },
  {
    src: "/photo-3-2025-06-25-16-04-45-removebg-preview-1.png",
    width: "w-[151.19px]",
    height: "h-[151.19px]",
    alt: "Partner logo 8",
  },
];

export const Home = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className="bg-white overflow-hidden w-full min-w-[1440px] relative">

      <section className="relative w-full">
        <CallToActionSection />
      </section>

      <section className="relative w-full">
        <HeroSection />
      </section>

      <section className="relative w-full">
        <div className="w-full h-[352px] bg-[linear-gradient(180deg,rgba(249,252,212,1)_0%,rgba(255,255,255,1)_100%)]" />
      </section>

      <section className="relative w-full">
        <NewsletterSection />
      </section>

      <section className="relative w-full">
        <ContactFormSection />
      </section>

      <section className="relative w-full">
        <GallerySection />
      </section>

      <section className="relative w-full flex justify-center py-12">
        <Card className="w-[345px] bg-white rounded-2xl border border-solid border-[#ae86314c] shadow-[10px_10px_50px_#28705a1a]">
          <CardContent className="flex flex-col items-start gap-2.5 p-[35px_35px_49px_35px]">
            <div className="flex flex-col items-start gap-7 w-full">
              <img
                className="w-[98.97px] h-[72px]"
                alt="Undraw growth curve"
                src="/undraw-growth-curve-kzjb-1.svg"
              />

              <div className="flex flex-col items-start gap-4 w-full">
                <h3 className="[font-family:'Lora',Helvetica] font-semibold text-black text-xl tracking-[-0.25px] leading-5">
                  Business, NGO &amp; Startup Incubation
                </h3>

                <p className="[font-family:'Lora',Helvetica] font-medium text-[#000000b2] text-sm text-justify tracking-[0] leading-[24.3px]">
                  We offer a full-cycle incubation and business development
                  service designed&nbsp;&nbsp;Business, NGO &amp; Startup
                  Incubation&nbsp;&nbsp;and&nbsp;&nbsp;Development Services for
                  startups, NGOs, CSOs, and businesses looking to transform
                  ideas into&nbsp;&nbsp;structured, operational ventures
                </p>
              </div>
            </div>

            <div className="inline-flex items-start justify-end gap-[9px]">
              <div className="[font-family:'Poppins',Helvetica] font-medium text-[#ae8631] text-[15px] tracking-[-0.25px] leading-5 whitespace-nowrap">
                Read more
              </div>

              <img
                className="w-5 h-5"
                alt="Arrow forward ios"
                src="/arrow-forward-ios.svg"
              />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="relative w-full">
        <TestimonialsSection onShowEventPlanning={() => navigate('/eventplanning')} />
      </section>

      <section className="relative w-full">
        <div className="w-full h-44 bg-[linear-gradient(180deg,rgba(250,255,186,1)_0%,rgba(255,255,255,1)_100%)]" />
      </section>

      <section className="relative w-full bg-[#faffba]">
        <div className="flex justify-center items-center py-[155px]">
          <div className="w-full overflow-hidden">
            <div className="flex items-center gap-[53.76px] animate-marquee">
              {partnerLogos.map((logo, index) => (
                <img
                  key={`logo-${index}`}
                  className={`${logo.width} ${logo.height} object-cover flex-shrink-0`}
                  alt={logo.alt}
                  src={logo.src}
                />
              ))}
              {partnerLogos.map((logo, index) => (
                <img
                  key={`logo-duplicate-${index}`}
                  className={`${logo.width} ${logo.height} object-cover flex-shrink-0`}
                  alt={logo.alt}
                  src={logo.src}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full">
        <OurMissionSection />
      </section>

      <section className="relative w-full">
        <TeamMembersSection />
      </section>

      <section className="relative w-full">
        <PartnersSection />
      </section>

      <section className="relative w-full flex justify-center py-8">
        <Button className="w-[243px] px-8 py-[15px] rounded-xl bg-[linear-gradient(131deg,rgba(174,134,49,1)_0%,rgba(40,112,90,1)_100%)] [font-family:'Lora',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[29.3px]">
          Read all
        </Button>
      </section>

      <section className="relative w-full">
        <FeaturesSection />
      </section>

      <section className="relative w-full">
        <FooterSection />
      </section>
    </div>
  );
};
