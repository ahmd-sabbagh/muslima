import React from "react";
import Image from "next/image";
import { logo_reg } from "@/assets";
import { useTranslations } from "next-intl";
import SignByGoogle from "../_components/SignByGoogle";
import Or from "../_components/Or";
import LoginForm from "./LoginForm";
import { BgAuth ,BgWhite} from "@/components";

const LoginPage = () => {
  const t = useTranslations();
  return (
    <BgAuth>
      <BgWhite>
        {/* Logo */}
        <div className="relative w-[182px] h-[156px] mx-auto">
          <Image
            src={logo_reg}
            alt="logo"
            fill
            priority
            sizes="(max-width: 768px) 120px, 182px"
            className="object-contain"
          />
        </div>
        {/* Title */}
        <h3 className="font-bold text-[32px] text-center title-color mt-6">
          {t("login")}
        </h3>
        <p className="text-center desc-color text-sm mt-4">{t("login_desc")}</p>
        <SignByGoogle className="mt-8" />
        <Or className="mt-8" />
        <LoginForm />
      </BgWhite>
    </BgAuth>
  );
};

export default LoginPage;
