"use client";
import React from "react";
import { chat_solid, eye_solid, heart_solid, star_solid } from "@/assets";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, Variants } from "framer-motion";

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
  const parentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 1.06, rotate: 100 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 15,
        bounce: 0.4,
      },
    },
  };
  const pathname = usePathname();
  if (pathname === "/profile/setting" || pathname === "/messages") {
    return null;
  }
  return (
    // <div className="px-[15px] sticky bottom-5 w-full md:hidden z-[150] mt-11 md:mt-24">
    //   <div className="p-4 rounded-xl bg-main box-shadow flex items-center justify-between">
    //     {data.map((item, idx) => (
    //       <Link
    //         href={""}
    //         key={idx}
    //         className="relative w-10 h-10 md:w-[50px] md:h-[50px] rounded-full flex-c bg-white shadow-sm"
    //       >
    //         <div className="relative w-5 h-5">
    //           <Image
    //             src={item.icon}
    //             alt="icon"
    //             fill
    //             loading="lazy"
    //             sizes="20px"
    //             className="object-contain"
    //           />
    //         </div>
    //       </Link>
    //     ))}
    //   </div>
    // </div>
    <div className="px-[15px] sticky bottom-5 w-full md:hidden z-[150] mt-11 md:mt-24">
      <motion.div
        variants={parentVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-between md:gap-8 w-full md:w-fit md:hidden p-4 rounded-xl bg-main box-shadow"
      >
        {data.map((item, idx) => (
          <motion.a
            variants={childVariants}
            href={""}
            key={idx}
            className="relative w-10 h-10 md:w-[50px] md:h-[50px] rounded-full flex-c bg-white shadow-sm"
          >
            <div className="bg-white absolute w-[18px] h-[18px] rounded-full flex-c text-[10px] text-main -top-1 -start-1 z-10 box-shadow">
              {item.num}
            </div>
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
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
};

export default MobileSocialIcons;
