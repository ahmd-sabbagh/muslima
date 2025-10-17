import React from "react";
import { useTranslations } from "next-intl";
import Form from "./Form";
import Content from "./Content";
import { BgAuth, BgWhite } from "@/components";

const CompleteDataPage = () => {
  const t = useTranslations();
  return (
    <BgAuth>
      <BgWhite>
        {/* Title */}
        <h3 className="font-bold text-[32px] text-center title-color mt-6">
          {t("Complete data")}
        </h3>
        <p className="text-center desc-color text-sm mt-4">
          {t("Please enter the following information to complete your account")}
        </p>
        <Content />
      </BgWhite>
    </BgAuth>
  );
};

export default CompleteDataPage;
