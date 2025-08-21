import { facebook, instagram, linkedIn, x } from "@/assets";
import { cn } from "@/utils/cn";
import { CLASSNAME } from "@/utils/dtos";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SocialLinks = ({className}:CLASSNAME) => {
  const data = [
    {
      icon: linkedIn,
      name: "LinkedIn",
      link: "https://www.linkedin.com",
    },
    {
      icon: instagram,
      name: "Instagram",
      link: "https://www.instagram.com",
    },
    {
      icon: x,
      name: "X",
      link: "https://twitter.com", // أو X.com
    },
    {
      icon: facebook,
      name: "Facebook",
      link: "https://www.facebook.com",
    },
  ];
  return (
    <div className={cn("flex items-center justify-between lg:justify-normal lg:gap-[14px]",className)}>
      {data.map((social, idx) => (
        <Link
          href={social.link}
          target="blank"
          key={idx}
          className="h-[26px] w-[26px] lg:h-12 lg:w-12 rounded-full flex-c border border-[#DBDDE0]"
        >
          <div className="relative w-[14px] h-[14px] lg:w-6 lg:h-6">
            <Image src={social.icon} fill alt={social.name} loading="lazy" />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SocialLinks;
