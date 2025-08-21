"use client"
import { cn } from "@/utils/cn";
import { COUNTREIS } from "@/utils/dtos";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { MdOutlineArrowDropDown } from "react-icons/md";
import countries from "@/utils/countries-with-flags.json";
import Image from "next/image";
import { motion } from "framer-motion";
import { useClickOutside } from "@/hooks/useOutsideClick";

interface SelectCountriesProps {
  state: COUNTREIS | undefined;
  setState: React.Dispatch<React.SetStateAction<COUNTREIS | undefined>>;
  className?: string;
  lable:string;
  placholder:string;
}

const SelectCountries = ({
  className,
  state,
  setState,
  lable,
  placholder
}: SelectCountriesProps) => {
  const t = useTranslations();
  const [open, setOpen] = useState<boolean>(false);
  const clickMenu = () => {
    setOpen(false);
  };
  const menuRef = useClickOutside<HTMLDivElement>(clickMenu);
  // const buttonRef = useClickOutside<HTMLButtonElement>(clickMenu);
  return (
    <div className={cn("relative h-[52px] rounded-lg border", className)}>
      <div className="absolute text-xs bg-white px-1 top-[-8px] start-4 desc-color">
        {lable}
      </div>
      <button
        type="button"
        className="flex justify-between items-center w-full h-full px-4"
        // ref={buttonRef}
        onClick={() => setOpen(true)}
      >
        {state?.name ? (
          <div className="flex items-center gap-2">
            <div className="w-[22px] h-[16px] relative">
              <Image
                src={state.flag}
                alt="flag-icon"
                fill
                priority
                sizes="22px"
              />
            </div>
            <span className="title-color text-sm">{t(state.name)}</span>
          </div>
        ) : (
          <p className="text-xs desc-color">{placholder}</p>
        )}

        <span className={cn("desc-color text-xl transition",open ? "rotate-180":"rotate-0")}>
          <MdOutlineArrowDropDown />
        </span>
      </button>
      {/* menu */}
      {open && (
        <motion.div
          className="absolute z-20 top-[55px] start-0 w-full h-[200px] overflow-scroll h-scroll border border-color rounded-lg shadow-lg bg-gray-50"
          ref={menuRef}
        >
          <div className="flex flex-col gap-1">
            {countries.map((item, idx) => (
              <button
                type="button"
                key={idx}
                className="px-4 py-2 flex items-center gap-3 bg-white transition hover:bg-gray-100"
                onClick={() => {
                  setState(item)
                  setOpen(false)
                }}
              >
                <div className="w-[22px] h-[16px] relative">
                  <Image
                    src={item.flag}
                    alt="flag-icon"
                    fill
                    priority
                    sizes="22px"
                  />
                </div>
                <span className="title-color text-sm">{t(item.name)}</span>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SelectCountries;
