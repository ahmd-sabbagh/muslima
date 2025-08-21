"use client";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Input from "../_components/Input";
import { AddImage, RadioBtn, SelectCountries } from "@/components";
import { COUNTREIS } from "@/utils/dtos";

interface Props {
  setState: (value: boolean) => void;
}

const Form = ({ setState }: Props) => {
  const t = useTranslations();
  const router = useRouter();
  const [status, setStatus] = useState<string>();
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setState(true);
  };
  const [countries, setCountries] = useState<COUNTREIS>();
  return (
    <form onSubmit={onSubmit}>
      <AddImage />
      <div className="mt-5">
        <p>{t("Select the age you are looking for")}</p>
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-5 mt-2">
          <Input
            id="from"
            lable={t("from")}
            placeholder={t("from")}
            type="number"
          />
          <Input id="to" lable={t("to")} placeholder={t("to")} type="number" />
        </div>
        <div className="mt-2 md:mt-4">
          <p>{t("the address")}</p>
          <div className="flex items-center gap-4 md:gap-5 mt-3">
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
        <div className="mt-4">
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
        <button
          type="submit"
          className="flex-c w-full h-14 rounded-xl mt-6 bg-main text-white font-bold"
        >
          {t("next")}
        </button>
      </div>
    </form>
  );
};

export default Form;
