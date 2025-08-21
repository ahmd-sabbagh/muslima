import { cn } from "@/utils/cn";
import { CLASSNAME } from "@/utils/dtos";
import { useTranslations } from "next-intl";
import React from "react";

const Or = ({className}:CLASSNAME) => {
  const t = useTranslations();
  return (
    <div className={cn("flex items-center",className)}>
      <div className="grow h-[1px] bg-[#DBDDE0]" />
      <p className="px-3 min-w-fit desc-color ">{t("or_by")}</p>
      <div className="grow h-[1px] bg-[#DBDDE0]" />
    </div>
  );
};

export default Or;
