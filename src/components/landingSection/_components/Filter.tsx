"use client";
import { useTranslations } from "next-intl";
import React, { useState } from "react";

import Distance from "./Distance";
import Age from "./Age";
import { SelectFromMenu } from "@/components";
import { motion, Variants } from "framer-motion";

const Filter = () => {
  const t = useTranslations();
  const [sex, setSex] = useState<string>("");
  const [country, setCountry] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [km, setKm] = useState<string>("");
  const [ageFrom, setAgeFrom] = useState<string>("");
  const [ageTo, setAgeTo] = useState<string>("");
  const sexData = {
    title: t("Search for"),
    data: [t("male"), t("female")],
    state: sex,
    setState: setSex,
  };
  const countryData = {
    title: t("Country"),
    data: [t("Egypt"), t("Algeria"), t("Saudi Arabia"), t("Afghanistan")],
    state: country,
    setState: setCountry,
  };
  const cityData = {
    title: t("City"),
    data: [t("Egypt"), t("Algeria"), t("Saudi Arabia"), t("Afghanistan")],
    state: city,
    setState: setCity,
  };
  const kmData = {
    title: t("At a distance"),
    setState: setKm,
  };

  const ageData = {
    title: t("age"),
    placeholder1: t("from"),
    placeholder2: t("to"),
    data: ["20", "25", "30", "35", "40"],
    from: ageFrom,
    setFrom: setAgeFrom,
    to: ageTo,
    setTo: setAgeTo,
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const variants: Variants = {
    init:{},
    anim:{}
  };

  return (
    <motion.div variants={variants}>
      <form
        onSubmit={onSubmit}
        className="shadow-md rounded-xl bg-white p-[18px] md:p-8 mt-5 md:mt-10 grid items-end grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6"
      >
        <SelectFromMenu {...sexData} />
        <Age {...ageData} />
        <SelectFromMenu {...countryData} />
        <SelectFromMenu {...cityData} />
        <Distance {...kmData} />
        <button
          type="submit"
          className="flex-c h-9 md:h-11 flex-1 p-3 bg-main rounded-xl w-full text-white font-bold"
        >
          {t("search")}
        </button>
      </form>
    </motion.div>
  );
};

export default Filter;
