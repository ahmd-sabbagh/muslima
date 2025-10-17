import { logo_color } from "@/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Logo = () => {
  return (
    <Link href={'/'} className="block relative w-[104px] h-[34px] md:w-[132px] md:h-[44px]">
      <Image
        src={logo_color}
        alt="logo"
        fill
        priority
        sizes="(min-width: 768px) 132px, 104px"
      />
    </Link>
  );
};

export default Logo;
