"use client";
import { chat_solid, eye_solid, heart_solid, star_solid } from "@/assets";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Statistics = () => {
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

  return (
    <motion.div
      variants={parentVariants}
      initial="hidden"
      animate="visible"
      className="md:flex items-center justify-around md:gap-8 w-full md:w-fit hidden"
    >
      <motion.div
        variants={childVariants}
        className="w-10 h-10 md:w-[50px] md:h-[50px] rounded-full flex-c bg-white shadow-sm font-bold text-xs md:text-sm text-main"
      >
        25%
      </motion.div>

      {data.map((item, idx) => (
        <motion.a
          variants={childVariants}
          href={""}
          key={idx}
          className="relative w-10 h-10 md:w-[50px] md:h-[50px] rounded-full flex-c bg-white shadow-sm"
        >
          <div className="bg-main absolute w-[18px] h-[18px] rounded-full flex-c text-[10px] text-white top-0 start-0 z-10">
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
  );
};

export default Statistics;
