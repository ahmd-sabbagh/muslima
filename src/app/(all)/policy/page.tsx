import { policyData } from "@/utils/data";
import { useTranslations } from "next-intl";
import React from "react";

const PolicyPage = () => {
  const t = useTranslations();
  return (
    <section className="pt-8 md:pt-20">
      <div className="container">
        <h3 className="font-bold text-xl md:text-3xl text-main text-center">
          {t("Policy and privacy")}
        </h3>
        <p className="desc-color max-w-[639px] mx-auto mt-4 md:mt-8 text-sm md:text-base text-center">
          {t("Policy and privacy desc")}
        </p>
        <div className="mt-8 md:mt-[72px] flex flex-col gap-8">
          {policyData.map((item, idx) => (
            <div key={idx} className="flex items-start flex-col md:flex-row gap-2 md:gap-8 lg:gap-20">
              <h4 className="text-sm font-bold title-color md:text-base min-w-[250px]">{item.key}</h4>
              <p className="desc-color text-sm md:text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PolicyPage;
