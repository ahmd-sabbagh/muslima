"use client";
import React, { useState } from "react";
import EditAccount from "./_components/editAcount/EditAccount";
import ChangePassword from "./_components/changePassword/ChangePassword";
import AccountSetting from "./_components/accountSetting/AccountSetting";
import { useTranslations } from "next-intl";
import { TabsNavbar } from "@/components";
import { TAP } from "@/utils/dtos";

const PageClone = () => {
  const [type, setType] = useState<string>("generalSettings");
  const t = useTranslations();
  const tabs: TAP[] = [
    {
      name: t("General settings"),
      value: "generalSettings",
    },
    {
      name: t("password word"),
      value: "passwordWord",
    },
    {
      name: t("Account settings"),
      value: "accountSettings",
    },
  ];
  return (
    <section>
      <div className="container">
        <TabsNavbar state={type} setState={setType} tabs={tabs} />
        {type === "generalSettings" ? (
          <EditAccount />
        ) : type === "passwordWord" ? (
          <ChangePassword />
        ) : (
          <AccountSetting />
        )}
      </div>
    </section>
  );
};

export default PageClone;
