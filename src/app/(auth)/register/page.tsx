import React from "react";
import BgWhite from "../_components/BgWhite";
import BgAuth from "../_components/BgAuth";
import { useTranslations } from "next-intl";
import SignByGoogle from "../_components/SignByGoogle";
import Or from "../_components/Or";
import RegisterForm from "./RegisterForm";

const RegisterPage = () => {
  const t = useTranslations();
  return (
    <BgAuth>
      <BgWhite>
        {/* Title */}
        <h3 className="font-bold text-[32px] text-center title-color mt-6">
          {t("Create your account")}
        </h3>
        <p className="text-center desc-color text-sm mt-4">
          {t("Go ahead and create your own account on the platform now")}
        </p>
        <SignByGoogle className="mt-8" />
        <Or className="mt-8" />
        <RegisterForm />
      </BgWhite>
    </BgAuth>
  );
};

export default RegisterPage;
