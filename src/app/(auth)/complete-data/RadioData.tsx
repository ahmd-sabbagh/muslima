"use client";

import { RadioBtn } from "@/components";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

const RadioData = () => {
  const t = useTranslations();
  const router = useRouter();
  const [smoke, setSmoke] = useState<string>();
  const [look, setLook] = useState<string>();
  const [body, setBody] = useState<string>();
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.replace("/");
  };
  return (
    <form onSubmit={onSubmit}>
      <div>
        <p>{t("Do you smoke")}</p>
        <div className="flex flex-wrap items-center gap-2 md:gap-6 mt-2">
          <RadioBtn
            state={smoke}
            setState={setSmoke}
            value="yes"
            title={t("yes")}
          />
          <RadioBtn
            state={smoke}
            setState={setSmoke}
            value="no"
            title={t("no")}
          />
          <RadioBtn
            state={smoke}
            setState={setSmoke}
            value="sometimes"
            title={t("sometimes")}
          />
        </div>
      </div>
      <div className="mt-8">
        <p>{t("Define your look")}</p>
        <div className="flex flex-wrap items-center gap-2 md:gap-6 mt-2">
          <RadioBtn
            state={look}
            setState={setLook}
            value="Below average"
            title={t("Below average")}
          />
          <RadioBtn
            state={look}
            setState={setLook}
            value="middle"
            title={t("middle")}
          />
          <RadioBtn
            state={look}
            setState={setLook}
            value="attractive"
            title={t("attractive")}
          />
          <RadioBtn
            state={look}
            setState={setLook}
            value="Very attractive"
            title={t("Very attractive")}
          />
        </div>
      </div>
      <div className="mt-8">
        <p>{t("Body shape")}</p>
        <div className="flex flex-wrap items-center gap-2 md:gap-6 mt-2">
          <RadioBtn
            state={body}
            setState={setBody}
            value="slim"
            title={t("slim")}
          />
          <RadioBtn
            state={body}
            setState={setBody}
            value="middle"
            title={t("middle")}
          />
          <RadioBtn
            state={body}
            setState={setBody}
            value="athlete"
            title={t("athlete")}
          />
          <RadioBtn
            state={body}
            setState={setBody}
            value="huge"
            title={t("huge")}
          />
        </div>
      </div>
      <button
        type="submit"
        className="flex-c w-full h-14 rounded-xl mt-8 bg-main text-white font-bold"
      >
        {t("Save and follow")}
      </button>
    </form>
  );
};

export default RadioData;
