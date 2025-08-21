"use client";
import { useClickOutside } from "@/hooks/useOutsideClick";
import { cn } from "@/utils/cn";
import { AnimatePresence, motion } from "framer-motion";
import React, { useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

interface Props {
  title: string;
  data: string[];
  placeholder1: string;
  placeholder2: string;
  from: string;
  setFrom: (value: string) => void;
  to: string;
  setTo: (value: string) => void;
  className?: string;
}

const Age = ({
  title,
  data,
  placeholder1,
  placeholder2,
  from,
  setFrom,
  to,
  setTo,
  className,
}: Props) => {
  const [openFrom, setOpenFrom] = useState<boolean>(false);
  const [openTo, setOpenTo] = useState<boolean>(false);
  const fromBtnRef = useRef<HTMLButtonElement>(null);
  const toBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useClickOutside<HTMLDivElement>(() => {
    setOpenFrom(false);
    setOpenTo(false);
  }, [fromBtnRef, toBtnRef]);

  const clickHandler = (item: string) => {
    if (openFrom) {
      setFrom(item);
      setOpenFrom(false);
      setOpenTo(false);
    } else {
      setTo(item);
      setOpenTo(false);
      setOpenFrom(false);
    }
  };
  return (
    <div className={className}>
      <h4 className="text-gray text-sm md:text-base">{title}</h4>
      <div className="relative bg-[#F5F7F9] mt-1 rounded-xl border border-[#A8A8C324] desc-color flex items-center gap-2">
        <button
          type="button"
          className="flex items-center justify-between w-full h-9 md:h-11 px-3"
          onClick={() => {
            setOpenFrom(!openFrom);
            setOpenTo(false);
          }}
          ref={fromBtnRef}
        >
          <span className="text-xs">{from ? from : placeholder1}</span>
          <span
            className={cn(
              "transition duration-500",
              openFrom ? "rotate-180" : "rotate-0"
            )}
          >
            <IoIosArrowDown />
          </span>
        </button>
        <button
          type="button"
          className="flex items-center justify-between w-full h-9 md:h-11 px-3"
          onClick={() => {
            setOpenTo(!openTo);
            setOpenFrom(false);
          }}
          ref={toBtnRef}
        >
          <span className="text-xs">{to ? to : placeholder2}</span>
          <span
            className={cn(
              "transition duration-500",
              openTo ? "rotate-180" : "rotate-0"
            )}
          >
            <IoIosArrowDown />
          </span>
        </button>
        <AnimatePresence>
          {(openFrom || openTo) && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: [0, 20, 0, 10, 0],
              }}
              exit={{ opacity: 0, y: 30 }}
              transition={{
                ease: "easeInOut",
                duration: 0.5,
              }}
              ref={menuRef}
              className="absolute w-full top-[calc(100%+6px)] start-0 box-shadow bg-white rounded-xl overflow-hidden z-50"
            >
              {data.map((item, idx) => (
                <button
                  type="button"
                  key={idx}
                  className="px-4 py-2 block w-full text-start bg-white transition hover:bg-gray-100"
                  onClick={() => clickHandler(item)}
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Age;
