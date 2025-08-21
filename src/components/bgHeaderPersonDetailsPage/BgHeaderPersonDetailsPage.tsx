import { header_details } from "@/assets";
import { CHILDREN } from "@/utils/dtos";
import React from "react";

const BgHeaderPersonDetailsPage: React.FC<CHILDREN> = ({ children }) => {
  return (
    <section
      className="mt-5 md:mt-8 bg-cover bg-center pt-7 pb-9"
      style={{ backgroundImage: `url(${header_details.src})` }}
    >
      {children}
    </section>
  );
};

export default BgHeaderPersonDetailsPage;
