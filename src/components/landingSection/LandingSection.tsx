import { header_footer_web } from "@/assets";
import React from "react";
import ProfileWidget from "../profileWidget/ProfileWidget";
import Statistics from "./_components/Statistics";
import Filter from "./_components/Filter";
import Link from "next/link";
import { useTranslations } from "next-intl";

const LandingSection = () => {
  const t = useTranslations();
  return (
    <section className="relative">
      <div
        className=" absolute w-full h-[242px] md:h-[349px] bg-cover bg-center z-[-1]"
        style={{ backgroundImage: `url(${header_footer_web.src})` }}
      />
      <div className="container">
        <div className="pt-[98px] lg:pt-[125px] md:flex items-center justify-between">
          <Link href={""} className="mb-4 block md:hidden">
            <span className="text-gray text-sm ">
              {t("hello") + "," + " " + "احمد" + " "}
            </span>
            <span className="font-bold text-sm text-main">
              {t("Complete your profile")}
            </span>
          </Link>

          <div className="hidden md:block">
            <ProfileWidget />
          </div>
          <Statistics />
        </div>
        <Filter />
      </div>
    </section>
  );
};

export default LandingSection;
