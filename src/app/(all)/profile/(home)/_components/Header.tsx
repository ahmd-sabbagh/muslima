"use client";
import { edit_gray_icon, edit_white_icon, men_image_default } from "@/assets";
import { BgHeaderPersonDetailsPage, NameImageIcon } from "@/components";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React, { ChangeEvent, useState } from "react";

const Header = () => {
  const t = useTranslations();
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const status = true;
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
      setFile(selectedFile);
    }
  };
  return (
    <BgHeaderPersonDetailsPage>
      <div className="container">
        <div className="flex items-start gap-4 md:gap-8">
          {/* Image */}
          <div className="relative flex-c w-[150px] h-[161px] md:w-[226px] md:h-[266px] bg-[#E8EDF2] rounded-xl border border-[#F0F2F5]">
            <label
              htmlFor="img"
              className="w-8 md:w-[42px] h-8 md:h-[42px] rounded-full bg-main absolute top-[-10px] end-[-10px] md:top-[-15px] md:end-[-15px] flex-c border-2 border-white cursor-pointer z-10"
            >
              <input
                type="file"
                id="img"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
              <div className="relative w-[18px] h-[18px] md:w-6 md:h-6">
                <Image
                  src={edit_white_icon}
                  alt="edit icon"
                  fill
                  loading="lazy"
                  sizes="18px, (min-width: 768px) 24px"
                />
              </div>
            </label>
            {preview ? (
              <Image
                src={preview}
                alt="person image"
                fill
                loading="lazy"
                sizes="(min-width: 768px) 226px, 150px"
                className="object-cover rounded-xl"
              />
            ) : (
              <div className="w-[88px] h-[88px] md:w-[158px] md:h-[158px] relative">
                <Image
                  src={men_image_default}
                  alt="image man"
                  fill
                  loading="lazy"
                  sizes="(max-width: 767px) 88px, 158px"
                />
              </div>
            )}
          </div>
          {/* Text */}
          <div className="flex justify-between grow md:mt-8">
            {/* Info */}
            <div>
              <NameImageIcon
                icon={men_image_default}
                className="text-main"
                name="عبدالله سليم"
              />
              <h3 className="text-[#92999F] text-sm md:text-base mt-1.5">
                {"مصر ، المعادي ، القاهرة"}
              </h3>
              <p className="text-[#92999F] text-sm md:text-base mt-1.5">
                <span>{t("Search for") + " " + ":" + " "}</span>
                <span>{"انثى 31 - 47"}</span>
              </p>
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
            </div>
            {/* Link to edit account */}
            <Link
              href={"/profile/setting"}
              className="relative w-[18px] h-[18px] md:w-6 md:h-6"
            >
              <Image
                src={edit_gray_icon}
                alt="edit icon"
                fill
                loading="lazy"
                sizes="18px, (min-width: 768px) 24px"
              />
            </Link>
          </div>
        </div>
      </div>
    </BgHeaderPersonDetailsPage>
  );
};

export default Header;
