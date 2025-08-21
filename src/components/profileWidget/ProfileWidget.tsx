import { profile_default } from "@/assets";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ProfileWidget = () => {
    const t = useTranslations()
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
      <div className="text-sm lg:text-base">
        <h3 className="text-gray">{"مرحبا ، عبدالله"}</h3>
        <Link href={""} className="text-main font-bold">{t("complete_your_profile")}</Link>
      </div>
    </div>
  );
};

export default ProfileWidget;
