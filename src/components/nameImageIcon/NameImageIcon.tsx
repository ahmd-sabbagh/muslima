import { cn } from "@/utils/cn";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface Props{
    name:string;
    className?:string
    icon:StaticImageData
}

const NameImageIcon = ({name,className,icon}:Props) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="relative w-[30px] h-[30px]">
        <Image
          src={icon}
          alt="image icon"
          fill
          loading="lazy"
          sizes="30px"
        />
      </div>
      <h3 className={cn("font-bold md:text-lg" ,className ? className : "title-color")}>{name}</h3>
    </div>
  );
};

export default NameImageIcon;
