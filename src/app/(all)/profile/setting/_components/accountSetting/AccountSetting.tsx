import { useTranslations } from "next-intl";
import React, { useState } from "react";
import TitlePage from "../../../(home)/_components/TitlePage";
import { RadioBtn, SelectFromMenu, SubmitButton } from "@/components";

const AccountSetting = () => {
  const t = useTranslations();
  const [status, setStatus] = useState<string>();
  const [viewAccount, setViewAccount] = useState<string>();
  const [timeZone, setTimeZone] = useState<string>("");
  const [timeFormate, setTimeFormate] = useState<string>("");
  const timeZoneData = {
    title: t("Time zone"),
    data: [t("Japan"), t("India"), t("Germany"), t("Afghanistan"), t("Egypt")],
    state: timeZone,
    setState: setTimeZone,
  };
  const timeFormateData = {
    title: t("Time and date format"),
    data: [t("Japan"), t("India"), t("Germany"), t("Afghanistan"), t("Egypt")],
    state: timeFormate,
    setState: setTimeFormate,
  };
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <div>
      <TitlePage
        title={t("Adjust your personal account")}
        description={t("Adjust your personal account desc")}
      />
      <form onSubmit={onSubmit} className="mt-9">
        <h5 className="font-bold text-main">
          {t("Internet connection options")}
        </h5>
        <div className="grid items-start gap-8 lg:gap-[129px] lg:grid-cols-2 mt-7">
          {/* Radio */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            <div>
              <h5 className="title-color font-bold">{t("status")}</h5>
              <div className="mt-2 flex flex-col gap-3">
                <RadioBtn
                  state={status}
                  setState={setStatus}
                  value="online"
                  title={t("Appearance is connected")}
                />
                <RadioBtn
                  state={status}
                  setState={setStatus}
                  value="busy"
                  title={t("Appearing busy")}
                />
              </div>
            </div>
            <div>
              <h5 className="title-color font-bold">
                {t("View your account")}
              </h5>
              <div className="mt-2 flex flex-col gap-3">
                <RadioBtn
                  state={viewAccount}
                  setState={setViewAccount}
                  value="yes"
                  title={t("Show my account to users")}
                />
                <RadioBtn
                  state={viewAccount}
                  setState={setViewAccount}
                  value="no"
                  title={t("Hide my account from users")}
                />
              </div>
            </div>
          </div>
          {/* Time Zone */}
          <div>
            <h5 className="title-color font-bold">{t("Customize the site")}</h5>
            <div className="mt-2 flex flex-col md:flex-row gap-4">
              <SelectFromMenu {...timeZoneData} className="w-full" />
              <SelectFromMenu {...timeFormateData} className="w-full" />
            </div>
          </div>
        </div>
        <div className="mt-16 md:flex md:justify-end">
          <SubmitButton
            className="w-full md:w-fit px-8"
            name={t("save edit")}
          />
        </div>
      </form>
    </div>
  );
};

export default AccountSetting;
