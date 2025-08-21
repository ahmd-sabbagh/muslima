"use client";
import { profile_default } from "@/assets";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
interface Props {
  setState?: (value: boolean) => void;
}

const ProfileWidget = ({ setState }: Props) => {
  const t = useTranslations();
  const router = useRouter();
  const clickHandler = () => {
    router.replace("/profile");
    if (setState) {
      setState(false);
    }
  };
  return (
    <div className="flex items-center gap-3">
      <div className="w-14 h-14 lg:w-[87px] lg:h-[87px] rounded-full relative overflow-hidden bg-white p-2">
        <Image
          src={profile_default}
          alt="profile-image"
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 87px, 56px"
        />
      </div>
      <div
        className="text-sm lg:text-base cursor-pointer"
        onClick={clickHandler}
      >
        <h3 className="text-gray">{"مرحبا ، عبدالله"}</h3>
        <div className="text-main font-bold">{t("complete_your_profile")}</div>
      </div>
    </div>
  );
};

export default ProfileWidget;
