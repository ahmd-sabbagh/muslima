import { AddImage, Input, RadioBtn, SelectCountries } from "@/components";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import TitlePage from "../../../(home)/_components/TitlePage";
import { COUNTREIS } from "@/utils/dtos";

const EditAccount = () => {
  const t = useTranslations();
  const [countries, setCountries] = useState<COUNTREIS>();
  const [sex, setSex] = useState<string>();
  const [status, setStatus] = useState<string>();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <div>
      <TitlePage
        title={t("edit account")}
        description={t("edit account desc")}
      />
      <form
        onSubmit={onSubmit}
        className="flex flex-col md:flex-row gap-6 md:gap-5 mt-8"
      >
        <AddImage page="profile" />
        <div className="grow">
          <div className="grid grid-cols-4 gap-x-4 md:gap-x-7 gap-y-5 md:gap-y-8">
            <Input
              id="firsName"
              lable={t("first name")}
              placeholder={t("first name")}
              className="col-span-2"
            />

            <Input
              id="lastName"
              lable={t("last name")}
              placeholder={t("last name")}
              className="col-span-2"
            />
            <Input
              id="email"
              type="email"
              lable={t("email")}
              placeholder={t("email_placeholder")}
              className="col-span-4 md:col-span-2"
            />
            <SelectCountries
              className="col-span-4 md:col-span-2"
              state={countries}
              setState={setCountries}
              lable={t("Nationality")}
              placholder={t("Select country")}
            />
            {/* sex */}
            <div className="col-span-4 lg:col-span-2 lg:hidden">
              <h4>{t("the sex")}</h4>
              <div className="flex items-center gap-6 mt-5">
                <RadioBtn
                  state={sex}
                  setState={setSex}
                  value="male"
                  title={t("male")}
                />
                <RadioBtn
                  state={sex}
                  setState={setSex}
                  value="female"
                  title={t("female")}
                />
              </div>
            </div>
            {/* Adress */}
            <div className="col-span-4 lg:col-span-2">
              <h4>{t("the address")}</h4>
              <div className="grid grid-cols-2 gap-x-4 md:gap-x-7 mt-2">
                <SelectCountries
                  className="grow"
                  state={countries}
                  setState={setCountries}
                  lable={t("State")}
                  placholder={t("Select country")}
                />
                <SelectCountries
                  className="grow"
                  state={countries}
                  setState={setCountries}
                  lable={t("Governorate")}
                  placholder={t("Governorate")}
                />
              </div>
            </div>
            {/* age */}
            <div className="col-span-4 lg:col-span-2">
              <h4>{t("Select the age you are looking for")}</h4>
              <div className="grid grid-cols-2 gap-x-4 md:gap-x-7 mt-2">
                <Input
                  id="from"
                  lable={t("from")}
                  placeholder={t("from")}
                  type="number"
                />
                <Input
                  id="to"
                  lable={t("to")}
                  placeholder={t("to")}
                  type="number"
                />
              </div>
            </div>
            {/* sex */}
            <div className="col-span-4 lg:col-span-2 hidden lg:block">
              <h4>{t("the sex")}</h4>
              <div className="flex items-center gap-6 mt-5">
                <RadioBtn
                  state={sex}
                  setState={setSex}
                  value="male"
                  title={t("male")}
                />
                <RadioBtn
                  state={sex}
                  setState={setSex}
                  value="female"
                  title={t("female")}
                />
              </div>
            </div>
            <div className="col-span-4 lg:col-span-2">
              <p>{t("marital status")}</p>
              <div className="flex items-center flex-wrap gap-1 md:gap-6 mt-2">
                <RadioBtn
                  state={status}
                  setState={setStatus}
                  value="married"
                  title={t("married")}
                />
                <RadioBtn
                  state={status}
                  setState={setStatus}
                  value="bachelor"
                  title={t("bachelor")}
                />
                <RadioBtn
                  state={status}
                  setState={setStatus}
                  value="A widower"
                  title={t("A widower")}
                />
                <RadioBtn
                  state={status}
                  setState={setStatus}
                  value="absolute"
                  title={t("absolute")}
                />
              </div>
            </div>
          </div>
          <div className="mt-16 md:flex md:justify-end">
            <button
              type="submit"
              className="flex-c w-full md:w-[218px] h-14 rounded-xl mt-6 bg-main text-white font-bold"
            >
              {t("save edit")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditAccount;
