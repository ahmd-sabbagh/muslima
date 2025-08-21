import { Card } from "@/components";
import { data } from "@/utils/data";
import { useTranslations } from "next-intl";
import React from "react";

const SimilarMembers = () => {
  const t = useTranslations();
  return (
    <section className="mt-8 md:mt-[110px]">
      <div className="container">
        <h3 className="title-color font-bold md:text-xl">
          {t("Similar members")}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-5 md:gap-x-5 md:gap-y-8 mt-3 md:mt-4">
          {data.slice(0,4).map((item, idx) => (
            <Card {...item} key={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimilarMembers;
