"use client";

import { registeration_bg } from "@/assets";
import { cn } from "@/utils/cn";
import { CLASSNAME } from "@/utils/dtos";
import { useTranslations } from "next-intl";

const MailingList = ({ className }: CLASSNAME) => {
  const t = useTranslations();
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <div
      className={cn(
        "max-w-[1148px] mx-auto rounded-[20px] md:rounded-[33px] bg-cover bg-center py-5 px-6 md:py-14 text-white text-center",
        className
      )}
      style={{ backgroundImage: `url(${registeration_bg.src})` }}
    >
      <p className="md:text-xl">{t("Mailing list")}</p>
      <h4 className="md:mt-4 text-xl md:text-4xl font-bold">
        {t("Subscribe to email")}
      </h4>
      <p className="text-xs md:text-base mt-2 md:mt-4">
        {t("Subscribe to email desc")}
      </p>
      {/* email */}
      <form
        onSubmit={onSubmit}
        className="max-w-[566px] mx-auto p-[10px] border border-color mt-5 md:mt-8 rounded-[35px] flex gap-4 items-center justify-between"
      >
        <input
          type="email"
          placeholder={t("Enter your email")}
          className="bg-transparent placeholder:text-white placeholder:text-xs md:placeholder:text-base px-2 grow"
        />
        <button
          type="submit"
          className="bg-white text-main text-sm md:text-base md:font-bold w-[82px] md:w-[140px] md:h-[50px] h-[33px] rounded-[25px]"
        >
          {t("Subscribe")}
        </button>
      </form>
    </div>
  );
};

export default MailingList;
