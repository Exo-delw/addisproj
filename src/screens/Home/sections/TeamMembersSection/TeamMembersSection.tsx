import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const teamMembers = [
  {
    name: "Tinsae Bizuneh",
    title: "Founder, Tina Wright Loss",
    image: "..//frame-141-1.png",
  },
  {
    name: "Selamawit Demissie",
    title: "Founder, Fidel Tutorial",
    image: "..//frame-141-2.png",
  },
  {
    name: "Elshaday Aklilu",
    title: "CEO, Afriquick Delivery PLC",
    image: "..//frame-141-3.png",
  },
];

export const TeamMembersSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white py-12 px-4">
      <h2 className="pt-16 mb-16 pl-24 text-4xl font-bold text-[#064028]">
  What our clients say
</h2>


      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-gold rounded-2xl border-0 overflow-hidden">
            <CardContent className="flex flex-col items-center p-6">
              <div className="w-full max-w-[338px] h-[351px] bg-white rounded-lg overflow-hidden flex items-center justify-center p-2">
                <div className="h-[334px] w-[323px] rounded [background:url(..//frame-141.png)_50%_50%_/_cover]" />
              </div>

              <h3 className="mt-5 [font-family:'Poppins',Helvetica] font-medium text-white text-[32px] leading-10 whitespace-nowrap">
                Kiya Sibhat
              </h3>

              <p className="mt-4 [font-family:'Inter',Helvetica] font-normal text-white text-base text-center tracking-[0.10px] leading-5 max-w-[207px]">
                President, Born Again Charity Association
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-8">
            <Card className="bg-[#00000000] rounded-[18.27px] border-[1.14px] border-solid border-[#28705a] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
              <CardContent className="p-8">
                <p className="[font-family:'Inter',Helvetica] font-normal text-black text-base tracking-[0.29px] leading-[22.8px]">
                  &quot;Lorem ipsum dolor sit amet consectetur. Nascetur ipsum
                  sit a ultrices tincidunt sed nulla nunc. In in at ut donec non
                  viverra in maecenas semper. Ipsum curabitur tincidunt
                  ridiculus vulputate aliquam arcu ullamcorper. Tortor feugiat
                  elementum bibendum semper tincidunt id. Lacus at turpis
                  scelerisque nec cras sit eget sed nunc.&quot;
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {teamMembers.map((member, index) => (
                <Card
                  key={index}
                  className="rounded-lg overflow-hidden border border-solid border-[#ae8631]"
                >
                  <CardContent className="flex flex-col items-center p-2">
                    <div className="w-full h-[175.5px] bg-white rounded overflow-hidden flex items-center justify-center p-1">
                      <div
                        className="h-[167px] w-full rounded-sm"
                        style={{
                          background: `url(${member.image}) 50% 50% / cover`,
                        }}
                      />
                    </div>

                    <h4 className="mt-2.5 [font-family:'Poppins',Helvetica] font-medium text-black text-base leading-5 text-center">
                      {member.name}
                    </h4>

                    <p className="mt-2 [font-family:'Inter',Helvetica] font-normal text-black text-[8px] text-center tracking-[0.05px] leading-[10px]">
                      {member.title}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
