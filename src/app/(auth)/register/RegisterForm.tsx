"use client";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import Input from "../_components/Input";
import { RadioBtn, SelectCountries } from "@/components";
import { COUNTREIS } from "@/utils/dtos";
import Link from "next/link";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const t = useTranslations();
  const router = useRouter()
  const [showPass, setShowPass] = useState<boolean>(false);
  const [countries, setCountries] = useState<COUNTREIS>();
  const [sex, setSex] = useState<string>();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.replace("/complete-data")
  };
  return (
    <form onSubmit={onSubmit} className="mt-6">
      <div className="flex flex-col md:flex-row items-center gap-5">
        <div className="w-full">
          <Input
            id="firsName"
            lable={t("first name")}
            placeholder={t("first name")}
          />
        </div>
        <div className="w-full">
          <Input
            id="lastName"
            lable={t("last name")}
            placeholder={t("last name")}
          />
        </div>
      </div>
      <Input
        id="email"
        type="email"
        lable={t("email")}
        placeholder={t("email_placeholder")}
        className="mt-5"
      />
      <SelectCountries
        className="mt-5"
        state={countries}
        setState={setCountries}
        lable={t("Nationality")}
        placholder={t("Select country")}
      />
      <Input
        className="mt-5"
        id="password"
        lable={t("password")}
        placeholder={t("password_placeholder")}
        showToggle
        showPass={showPass}
        onToggle={() => setShowPass(!showPass)}
      />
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
      <div className="text-sm desc-color max-w-[331px] mt-6">
        <span>{t("By creating an account, you agree to") + " "}</span>
        <Link href={""} className="title-color">
          {t("privacy policy") + " "}
        </Link>
        <span>{t("our own") + " "}</span>
        <Link href={""} className="title-color">
          {t("And terms and conditions") + " "}
        </Link>
      </div>
      <button
        type="submit"
        className="flex-c w-full h-14 rounded-xl mt-6 bg-main text-white font-bold"
      >
        {t("register")}
      </button>
      <div className="flex items-center gap-1 justify-center text-sm mt-5">
        <span>{t("Already have an account")}</span>
        <Link href={"/login"} className="text-main">
          {t("log in")}
        </Link>
      </div>
    </form>
  );
};

export default RegisterForm;
