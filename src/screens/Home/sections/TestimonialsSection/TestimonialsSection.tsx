import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const servicesData = [
  {
    id: 1,
    image: "/group.png",
    title: "Event Planning and Organization",
    description:
      "We provide full-service event planning for corporate events and professional gatherings, handling everything from venue selection and vendor coordination to budgeting, marketing, and on-site management.",
    imageClass: "w-[102px] h-[72.44px]",
  },
  {
    id: 2,
    image: "/undraw-pie-chart-eo9h-1.svg",
    title: "Management Outsourcing",
    description:
      "We provide flexible management outsourcing to boost efficiency and reduce overhead, covering areas like HR, sales, marketing, and admin.",
    imageClass: "w-[93px] h-[90.44px]",
  },
  {
    id: 3,
    image: "/frame-105.svg",
    title: "Marketing, Communication and Fundraising",
    description:
      "We offer full-suite marketing and fundraising services, from social media Marketing & Fundraising management and content creation, branding, sales outsourcing, full marketing outsourcing to donor engagement and fundraising strategy development.",
    imageClass: "w-16 h-[105.03px]",
  },
  {
    id: 4,
    image: "/frame-123.svg",
    title: "Investment, Business and Social Affairs Consulting",
    description:
      "We offer tailored consulting to help organizations grow sustainably, covering strategy, branding, investment advisory, and social impact. Our services span business growth, market entry, and team development across Ethiopia and East Africa.",
    imageClass: "w-[138.37px] h-[132.16px]",
  },
  {
    id: 5,
    image: "/undraw-pie-chart-eo9h-1-1.svg",
    title: "Business Clinic Hub",
    description:
      "An innovative initiative where we provide hands-on support to startups, small businesses, and developed companies assisting them with foundational and administrative tasks.",
    imageClass: "w-[100.77px] h-[98px]",
  },
  {
    id: 6,
    image: "/undraw-proud-coder-9prj-1.svg",
    title: "Web Development and Digital Marketing",
    description:
      "We provide tailored digital solutions, including responsive websites, system development, SEO, and e-commerce integration ensuring clients have functional, secure, and impactful online platforms.",
    imageClass: "w-[99px] h-[98.63px]",
  },
];

export const TestimonialsSection = ({ onShowEventPlanning }: { onShowEventPlanning?: () => void }): JSX.Element => {
  return (
    <section id="services" className="w-full py-12" bg-white>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {servicesData.map((service) => (
          <Card
            key={service.id}
            className="bg-white rounded-2xl border border-[#ae86314c] shadow-[5px_5px_50px_#28705a1a] overflow-hidden"
          >
            <CardContent className="flex flex-col gap-7 p-[35px]">
              <img
                className={`${service.imageClass}`}
                alt={service.title}
                src={service.image}
              />

              <div className="flex flex-col gap-4">
                <h3 className="[font-family:'Lora',Helvetica] font-semibold text-black text-xl tracking-[-0.25px] leading-5">
                  {service.title}
                </h3>

                <p className="[font-family:'Lora',Helvetica] font-medium text-[#000000b2] text-sm text-justify tracking-[0] leading-[24.3px]">
                  {service.description}
                </p>
              </div>

              <button 
                className="inline-flex items-center justify-end gap-[9px] mt-auto"
                onClick={service.id === 1 ? onShowEventPlanning : undefined}
              >
                <span className="[font-family:'Poppins',Helvetica] font-medium text-[#ae8631] text-[15px] tracking-[-0.25px] leading-5 whitespace-nowrap">
                  Read more
                </span>
                <img
                  className="w-5 h-5"
                  alt="Arrow forward"
                  src="/arrow-forward-ios.svg"
                />
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
