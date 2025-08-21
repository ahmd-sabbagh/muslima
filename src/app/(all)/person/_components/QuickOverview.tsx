import { appearanceData, personDetailsData } from "@/utils/data";
import { useTranslations } from "next-intl";
import React from "react";
import { Matching, PersonDetailsTable } from "@/components";

const QuickOverview = () => {
  const t = useTranslations();
  return (
    <section className="mt-12 md:mt-[67px]">
      <div className="container">
        <PersonDetailsTable
          title={t("Quick overview")}
          qualitiesLabel={t("His qualities")}
          lookingForLabel={t("What he's looking for")}
          data={personDetailsData}
        />
        <Matching />
        <PersonDetailsTable
          title={t("Appearance")}
          qualitiesLabel={t("His qualities")}
          lookingForLabel={t("What he's looking for")}
          data={appearanceData}
          className="mt-8 md:mt-12"
        />
        <Matching />
      </div>
    </section>
  );
};

export default QuickOverview;
