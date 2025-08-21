import Link from "next/link";
import React from "react";
import Header from "./_components/Header";
import { Matching, PersonDetailsTable } from "@/components";
import { appearanceData, personDetailsData } from "@/utils/data";
import { useTranslations } from "next-intl";

const ProfilePage = () => {
  const t = useTranslations();
  return (
    <section className="mt-4 md:mt-8">
      <Header />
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
    </section>
  );
};

export default ProfilePage;
