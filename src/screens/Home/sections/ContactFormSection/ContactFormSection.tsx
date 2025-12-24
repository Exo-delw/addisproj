import React from "react";

export const ContactFormSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white flex flex-col items-start px-4 py-8">
      <div className="w-full max-w-[872px] mx-auto">
        {/* Vision Section */}
        <div className="mb-12">
          <div className="[font-family:'Inter',Helvetica] font-medium text-[#064028] text-[10px] tracking-[0.40px] leading-[14px] uppercase mb-4">
            Our Vision
          </div>
          
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[28px] tracking-[-0.56px] leading-7 text-black mb-6">
            To become a leading African Business Solution driving innovation, economic empowerment, and sustainable social impact across the continent.
          </div>
          
        
          
          <div className="h-px w-full bg-[#064028] opacity-20"></div>
        </div>

        
        <div>
          <div className="[font-family:'Inter',Helvetica] font-medium text-[#064028] text-[10px] tracking-[0.40px] leading-[14px] uppercase mb-4">
            Our Mission
          </div>
          
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[28px] tracking-[-0.56px] leading-7 text-black">
            To provide cutting edge solutions in business consultancy, event management, marketing, and capacity building; empowering our clients to lead, grow, and achieve their vision.
          </div>
        </div>
      </div>
    </section>
  );
};
