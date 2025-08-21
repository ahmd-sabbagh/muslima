"use client";
import { lang as langIcon } from "@/assets";
import { setCookie } from "cookies-next/client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

interface Props {
  lang: string;
}

const Language = ({ lang }: Props) => {
  const router = useRouter();
  const changeLanguage = () => {
    if (lang === "ar") {
      setCookie("NEXT_LOCALE", "en");
    } else {
      setCookie("NEXT_LOCALE", "ar");
    }
    router.refresh();
  };
  return (
    <button className="block w-10 h-10 flex-c rounded-full bg-[#ABABAB21]" onClick={changeLanguage}>
      <div className="w-[18px] h-[18px] relative">
        <Image src={langIcon} alt="world icon" fill priority sizes="18px" />
      </div>
    </button>
  );
};

export default Language;
