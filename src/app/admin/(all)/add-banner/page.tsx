import { Back } from "@/components";
import { useTranslations } from "next-intl";
import React from "react";
import Form from "./_components/Form";

const AddBannerPage = () => {
  const t = useTranslations();
  return (
    <section className="p-4 lg:p-10">
      <Back text={t("Add a banner")} href="/admin/ads" />
      <Form />
    </section>
  );
};

export default AddBannerPage;
