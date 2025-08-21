import { file, send } from "@/assets";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const TextMessage = () => {
  const t = useTranslations();
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <form onSubmit={onSubmit} className="h-[57px] px-5 border-t border-[#EEF2F5] flex items-center gap-6 bg-white">
      <input
        type="text"
        placeholder={t("Write your message")}
        className="placeholder:text-[#9798B4] grow"
      />
      <label htmlFor="file" className="relative block w-[18px] h-5">
        <input type="file" id="file" className="hidden" />
        <Image src={file} alt="file icon" fill loading="lazy" sizes="18px" />
      </label>
      <button type="submit" className="flex-c w-9 h-9 bg-main rounded-full ">
        <div className="relative w-[15px] h-[13px]">
          <Image src={send} alt="sent icon" fill loading="lazy" sizes="15px" />
        </div>
      </button>
    </form>
  );
};

export default TextMessage;
