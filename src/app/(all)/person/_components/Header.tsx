"use client";
import {
  chat_solid,
  woman1,
  woman2,
  woman3,
  woman4,
  woman5,
  woman_icon,
} from "@/assets";
import { BgHeaderPersonDetailsPage, NameImageIcon } from "@/components";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useState } from "react";
import AddFavorite from "./AddFavorite";
import Link from "next/link";
import AddStar from "./AddStar";

const Header = () => {
  const t = useTranslations();
  const status = true;
  const [image, setImage] = useState(woman1);
  const images = [woman2, woman3, woman4, woman5];
  return (
    <BgHeaderPersonDetailsPage>
      <div className="container">
        <div className="flex items-center gap-8">
          {/* Image */}
          <div className="relative w-[150px] h-[203px] md:w-[226px] md:h-[266px] bg-[#E8EDF2] rounded-xl overflow-hidden border border-[#F0F2F5]">
            <Image
              src={image}
              alt="person image"
              fill
              loading="lazy"
              sizes="(min-width: 768px) 226px, 150px"
              className="object-cover"
            />
          </div>
          {/* Text */}
          <div className="flex flex-col sm:flex-row justify-between grow">
            {/* Info */}
            <div>
              <NameImageIcon icon={woman_icon} className="text-main" name="هند محمد" />
              <h3 className="text-[#92999F] text-sm md:text-base mt-1.5">
                {"مصر ، المعادي ، القاهرة"}
              </h3>
              <p className="text-[#92999F] text-sm md:text-base mt-1.5">
                <span>{t("Search for") + " " + ":" + " "}</span>
                <span>{"ذكر 31 - 47"}</span>
              </p>
              {/* online */}
              <div className="flex items-center gap-1.5 mt-1">
                <div
                  className={cn(
                    "w-3 h-3 rounded-full border border-white",
                    status ? "bg-[#84E49F]" : "bg-[#D9D9D9]"
                  )}
                />
                <span className="text-[#92999F] text-sm md:text-base">
                  {t("online now")}
                </span>
              </div>
              {/* Images web */}
              <div className="hidden sm:flex items-center gap-4 mt-8">
                {images.map((image, idx) => (
                  <button
                    type="button"
                    key={idx}
                    className="w-11 h-11 md:w-[62px] md:h-[62px] bg-[#E8EDF2] shadow-sm block relative rounded-xl overflow-hidden"
                    onClick={() => setImage(image)}
                  >
                    <Image
                      src={image}
                      alt="person image"
                      fill
                      loading="lazy"
                      sizes="(min-width: 768px) 62px, 44px"
                    />
                  </button>
                ))}
              </div>
            </div>
            {/* Actions */}
            <div className="flex sm:flex-col gap-5 mt-3 sm:mt-0">
              <AddStar />
              <Link
                href={""}
                className="block w-[34px] h-[34px] md:h-[51px] md:w-[51px] bg-white rounded-full box-shadow flex-c"
              >
                <div className="w-[13px] h-[13px] md:w-5 md:h-5 relative">
                  <Image
                    src={chat_solid}
                    alt="chat icon"
                    fill
                    loading="lazy"
                    sizes="(min-width: 768px) 20px, 13px"
                  />
                </div>
              </Link>
              <AddFavorite />
            </div>
          </div>
        </div>
        {/* Images web */}
        <div className="sm:hidden flex items-center gap-3 mt-4">
          {images.map((image, idx) => (
            <button
              type="button"
              key={idx}
              className="w-11 h-11 md:w-[62px] md:h-[62px] bg-[#E8EDF2] shadow-sm block relative rounded-xl overflow-hidden"
              onClick={() => setImage(image)}
            >
              <Image
                src={image}
                alt="person image"
                fill
                loading="lazy"
                sizes="(min-width: 768px) 62px, 44px"
              />
            </button>
          ))}
        </div>
      </div>
    </BgHeaderPersonDetailsPage>
  );
};

export default Header;
