import {
  chat_card_icon,
  image_icon,
  like,
  profile_default,
  woman_icon,
  woman_profil,
} from "@/assets";
import { cn } from "@/utils/cn";
import { CARD } from "@/utils/dtos";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import AddFavorite from "./_components/AddFavorite";
import Link from "next/link";
import NameImageIcon from "../nameImageIcon/NameImageIcon";

const Card = ({ image, name, adress, searching, date, numInmages }: CARD) => {
  const t = useTranslations();
  return (
    <div className="border border-[#F0F2F5] rounded-xl overflow-hidden box-shadow">
      {/* Image */}
      <Link
        href={"/person/1"}
        className={cn(
          "relative w-full h-[202px] md:h-[246px] bg-[#D6DFE8] block",
          image == undefined && "flex-c"
        )}
      >
        {image ? (
          <Image
            src={image}
            alt="person image"
            fill
            loading="lazy"
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="relative w-[94px] h-[118px]">
            <Image
              src={woman_profil}
              fill
              alt="profile default"
              loading="lazy"
              sizes="94px"
              className="object-contain"
            />
          </div>
        )}
      </Link>
      {/* Inf */}
      <div className="relative pt-5 pb-3 md:pb-5 px-3 md:px-4 bg-white">
        {/* status */}
        <div
          className={cn(
            "absolute w-5 h-5 rounded-full border border-white top-[-10px] end-4",
            image == undefined ? "bg-[#D9D9D9]" : "bg-[#84E49F]"
          )}
        />
        {/* text */}
        <NameImageIcon icon={woman_icon} name={name} />
        <h3 className="text-[#92999F] text-sm mt-1.5">{adress}</h3>
        <p className="text-[#92999F] text-sm mt-1.5">
          <span>{t("Search for") + " " + ":" + " "}</span>
          <span>{searching}</span>
        </p>
        <p className="text-[#92999F] text-sm mt-1.5">{date}</p>
      </div>
      <div className="py-2 px-4 bg-[#F1F4F7] shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-8">
          <AddFavorite />
          <Link href={"/messages"} className="block w-5 h-5 relative">
            <Image
              src={chat_card_icon}
              alt="chat icon"
              fill
              loading="lazy"
              sizes="20px"
            />
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-5 h-5">
            <Image
              src={image_icon}
              alt="image icon"
              loading="lazy"
              fill
              sizes="20px"
            />
          </div>
          <span className="text-[#343739]">{numInmages}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
