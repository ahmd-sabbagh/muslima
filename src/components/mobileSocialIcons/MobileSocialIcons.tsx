"use client";
import React from "react";
import { chat_solid, eye_solid, heart_solid, star_solid } from "@/assets";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const MobileSocialIcons: React.FC = () => {
  const data = [
    {
      icon: chat_solid,
      num: "5",
    },
    {
      icon: heart_solid,
      num: "+9",
    },
    {
      icon: eye_solid,
      num: "5",
    },
    {
      icon: star_solid,
      num: "5",
    },
  ];
  const pathname = usePathname();
  if (pathname === "/profile/setting" || pathname === "/messages") {
    return null;
  }
  return (
    <div className="px-[15px] sticky bottom-5 w-full md:hidden z-[150] mt-11 md:mt-24">
      <div className="p-4 rounded-xl bg-main box-shadow flex items-center justify-between">
        {data.map((item, idx) => (
          <Link
            href={""}
            key={idx}
            className="relative w-10 h-10 md:w-[50px] md:h-[50px] rounded-full flex-c bg-white shadow-sm"
          >
            <div className="relative w-5 h-5">
              <Image
                src={item.icon}
                alt="icon"
                fill
                loading="lazy"
                sizes="20px"
                className="object-contain"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileSocialIcons;
