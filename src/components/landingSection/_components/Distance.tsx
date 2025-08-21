import { useTranslations } from "next-intl";
import React from "react";

interface Props {
  title: string;
  setState: (value: string) => void;
}

const Distance = ({ title, setState }: Props) => {
  const t = useTranslations();
  return (
    <div>
      <h4 className="text-gray text-sm md:text-base">{title}</h4>
      <div className="bg-[#F5F7F9] mt-1 rounded-xl border border-[#A8A8C324] flex items-center  w-full h-9 md:h-11 px-3">
        <input
          type="text"
          className="flex-1 min-w-0 bg-transparent outline-none"
        />
        <div className="shrink-0 text-main text-xs">{t("km")}</div>
      </div>
    </div>
  );
};

export default Distance;