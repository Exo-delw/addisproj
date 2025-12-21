import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const partnersData = [
  {
    id: 1,
    backgroundImage: "url(..//frame-141-4.png)",
    headline: "Headline",
    description:
      "Facilisi risus ornare mauris et pretium aliquet. Lobortis auctor ultrices et potenti id vel eget tristique sed. Dictum lorem at a elementum nisi",
  },
  {
    id: 2,
    backgroundImage: "url(..//frame-141-5.png)",
    headline: "Headline",
    description:
      "Facilisi risus ornare mauris et pretium aliquet. Lobortis auctor ultrices et potenti id vel eget tristique sed. Dictum lorem at a elementum nisi",
  },
  {
    id: 3,
    backgroundImage: "url(..//frame-141-6.png)",
    headline: "Headline",
    description:
      "Facilisi risus ornare mauris et pretium aliquet. Lobortis auctor ultrices et potenti id vel eget tristique sed. Dictum lorem at a elementum nisi",
  },
];

export const PartnersSection = (): JSX.Element => {
  return (
    <section className="flex items-center gap-[21px] w-full justify-center px-4 bg-white">
      {partnersData.map((partner) => (
        <Card
          key={partner.id}
          className="flex flex-col w-full max-w-[363px] items-start gap-[23px] p-[15.5px] rounded-[15.5px] overflow-hidden border border-[#ae8631]"
        >
          <CardContent className="flex flex-col w-full items-start gap-[23px] p-0">
            <div
              className="relative self-stretch w-full h-[321px] rounded-[4px] bg-cover bg-center bg-no-repeat"
              style={{ background: partner.backgroundImage }}
            />

            <div className="flex flex-col w-full items-start gap-[23px]">
              <h3 className="text-[31px] leading-[39px] self-stretch [font-family:'Poppins',Helvetica] font-medium text-black tracking-[0]">
                {partner.headline}
              </h3>

              <p className="self-stretch [font-family:'Poppins',Helvetica] font-normal text-black text-[13.6px] tracking-[0.10px] leading-[19.5px]">
                {partner.description}
              </p>
            </div>

            <div className="text-[19.5px] leading-[39px] self-stretch [font-family:'Poppins',Helvetica] font-normal text-green text-right tracking-[0] cursor-pointer hover:underline">
              Read more
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
};
