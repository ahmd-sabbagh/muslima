import { password_icon } from "@/assets";
import Image from "next/image";
import React from "react";

interface Props {
  title: string;
  description: string;
  children: React.ReactNode;
}

const Cont = ({ title, description, children }: Props) => {
  return (
    <div className="bg-white rounded-xl p-4 pt-6 md:p-6 md:pt-8">
      <div className="relative w-[58px] h-[58px] mx-auto">
        <Image
          src={password_icon}
          alt="password icon"
          fill
          loading="lazy"
          sizes="58px"
        />
      </div>
      <div className="mt-6 text-center">
        <h5 className="font-bold md:text-xl title-color">{title}</h5>
        <p className="max-w-[275px] text-xs md:text-sm desc-color mx-auto mt-1 !leading-7">
          {description}
        </p>
      </div>
      {children}
    </div>
  );
};

export default Cont;
