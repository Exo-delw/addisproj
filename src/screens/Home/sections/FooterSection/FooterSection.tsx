import React from "react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";
import { Link } from "react-router-dom";


const services = [
  {
    label: "Event Planning and Organizing",
    path: "/eventplanning",
  },
  {
    label: "Digital Marketing Services",
    path: "/services/digital-marketing",
  },
  {
    label: "Business Clinic Hub",
    path: "/services/business-clinic",
  },
  {
    label: "Short Term Trainings",
    path: "/services/trainings",
  },
];


const contactInfo = [
  "+251-979-103-145 / +251-937-625-078",
  "info@stenartrading.com",
  "Addis Ababa, Ethiopia",
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex w-full items-center gap-32 px-8 lg:px-[117px] lg:pl-[161px] py-16 bg-[#064028]
">
      <div className="flex flex-col w-full max-w-[392px] items-start justify-between px-6 py-8 rounded-2xl border border-solid border-[#ae8631]">
        <div className="flex-col gap-6 flex items-start w-full">
          <div className="inline-flex flex-col items-start gap-5">
            <div className="w-60 mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-white text-[10px] tracking-[0.40px] leading-[14px]">
              FEEDBACK
            </div>

            <h2 className="w-80 [font-family:'Poppins',Helvetica] font-normal text-[28px] tracking-[-0.56px] leading-7">
              <span className="text-[#B8860B] tracking-[-0.16px] leading-[36.4px]">
                Have any questions?
              </span>
              <span className="text-black tracking-[-0.16px] leading-[0.1px]">
                {" "}
                Contact us
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 w-full">
            <div className="w-full">
              <Label
                htmlFor="fullname"
                className="opacity-40 [font-family:'Inter',Helvetica] font-medium text-black text-[10px] tracking-[0.40px] leading-[14px] px-3"
              >
                FULL NAME
              </Label>
              <Input
                id="fullname"
                className="h-14 w-full rounded-xl border border-solid border-[#ae8631a8] px-3 py-2"
              />
            </div>

            <div className="w-full">
              <Label
                htmlFor="phone"
                className="opacity-40 [font-family:'Inter',Helvetica] font-medium text-black text-[10px] tracking-[0.40px] leading-[14px] px-3"
              >
                PHONE NUMBER
              </Label>
              <Input
                id="phone"
                className="h-14 w-full rounded-xl border border-solid border-[#ae8631a8] px-3 py-2"
              />
            </div>

            <div className="w-full">
              <Label
                htmlFor="email"
                className="opacity-40 [font-family:'Inter',Helvetica] font-medium text-black text-[10px] tracking-[0.40px] leading-[14px] px-3"
              >
                YOUR EMAIL
              </Label>
              <Input
                id="email"
                type="email"
                className="h-14 w-full rounded-xl border border-solid border-[#ae8631a8] px-3 py-2"
              />
            </div>

            <div className="w-full">
              <Label
                htmlFor="message"
                className="opacity-40 [font-family:'Inter',Helvetica] font-medium text-black text-[10px] tracking-[0.40px] leading-[14px] px-3"
              >
                YOUR MESSAGE
              </Label>
              <Textarea
                id="message"
                className="h-[167px] w-full rounded-xl border border-solid border-[#ae8631a8] px-3 py-2 resize-none"
              />
            </div>
          </div>

          <Button className="w-[205px] gap-[8.44px] px-[27px] py-[12.65px] bg-gold rounded-[10.12px] hover:bg-gold/90">
            <span className="[font-family:'Lora',Helvetica] font-medium text-white text-[16.9px] tracking-[0] leading-[24.7px] whitespace-nowrap">
              Send message
            </span>
          </Button>
        </div>

        <div className="flex items-end justify-center w-full opacity-40 [font-family:'Inter',Helvetica] font-normal text-black text-[10px] tracking-[0] leading-[14px] mt-8">
          Privacy
        </div>
      </div>

      <div className="flex flex-col w-full max-w-[608px] items-start justify-between py-8">
        <div className="flex-col gap-16 flex items-start w-full">
          <div className="gap-6 flex items-start w-full">
            <div className="flex-1 flex flex-col items-start gap-6">
              <div className="mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#B8860B] text-[10px] tracking-[0.40px] leading-[14px]">
                SERVICES
              </div>

             <div className="flex flex-col items-start gap-[5px] w-full">
  {services.map((service) => (
    <Link
      key={service.path}
      to={service.path}
      className="[font-family:'Lora',Helvetica] font-normal text-white text-xs tracking-[0] leading-[30.0px] w-full hover:underline"
    >
      {service.label}
    </Link>
  ))}
</div>
            </div>

            <img
              className="w-[137.84px] h-[103px] object-cover"
              alt="Image"
              src="/image-11-1.png"
            />
          </div>

          <div className="w-full flex flex-col items-start gap-6">
            <div className="mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#B8860B] text-[10px] tracking-[0.40px] leading-[14px]">
              CONTACT US
            </div>

            <div className="flex flex-col items-start gap-[5px] w-full">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="[font-family:'Inter',Helvetica] font-normal text-white text-sm tracking-[0] leading-[19.6px] w-full"
                >
                  {info}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between w-full mt-8">
          <img
            className="flex-[0_0_auto]"
            alt="Social media"
            src="/socialmedia.svg"
          />

          <div className="opacity-40 [font-family:'Inter',Helvetica] font-normal text-black text-[10px] text-right tracking-[0] leading-[14px] whitespace-nowrap">
            © 2023 — Copyright
          </div>
        </div>
      </div>
    </footer>
  );
};
