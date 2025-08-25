"use client";
import { Card } from "@/components";
import { data } from "@/utils/data";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import React from "react";

const SuggestedMatches = () => {
  const parentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 1.06 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400, // قوة السوستة
        damping: 15, // كل ما قلّت → ارتداد أكتر
        bounce: 0.4, // درجة الارتداد
      },
    },
  };
  return (
    <section className="mt-8">
      <div className="container">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-5 md:gap-x-5 md:gap-y-8"
          variants={parentVariants}
          initial="hidden"
          animate="visible"
        >
          {data.map((item, idx) => (
            <motion.div key={idx} variants={childVariants}>
              <Card {...item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SuggestedMatches;
