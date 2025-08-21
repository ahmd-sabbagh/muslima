import { useTranslations } from "next-intl";
import React from "react";

const Matching = () => {
  const t = useTranslations();
  return (
    <div className="flex items-center justify-end gap-5 md:gap-[92px] mt-5 md:pe-16 lg:pe-28">
      <div className="flex items-center gap-[10px]">
        <div className="w-[14px] md:w-[22px] h-[14px] md:h-[22px] bg-[#84E49F] rounded-full" />
        <p className="text-sm md:text-base desc-color">{t("match")}</p>
      </div>
      <div className="flex items-center gap-[10px]">
        <div className="w-[14px] md:w-[22px] h-[14px] md:h-[22px] bg-[#FC7979] rounded-full" />
        <p className="text-sm md:text-base desc-color">
          {t("There is no compatibility")}
        </p>
      </div>
    </div>
  );
};

export default Matching;
