import { useTranslations } from "next-intl";
import React, { useState } from "react";
import TitlePage from "../../../(home)/_components/TitlePage";
import { ForgetPasswordModal, Input, SubmitButton } from "@/components";

const ChangePassword = () => {
  const t = useTranslations();
  const [open, setOpen] = useState<boolean>(false);

  const [showPass, setShowPass] = useState<boolean>(false);
  const [showNewPass, setShowNewPass] = useState<boolean>(false);
  const [showConfirmPass, setShowConfirmPass] = useState<boolean>(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <>
      <ForgetPasswordModal state={open} setState={setOpen} />
      <div>
        <TitlePage
          title={t("change password")}
          description={t("change password desc")}
        />

        <form onSubmit={onSubmit} className="mt-9 max-w-[866px] mx-auto">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              className="md:col-span-2"
              id="currentPassword"
              lable={t("Current password")}
              placeholder={t("Current password placeholder")}
              showToggle
              showPass={showPass}
              onToggle={() => setShowPass(!showPass)}
            />
            <Input
              className="md:col-span-1"
              id="newPassword"
              lable={t("new password")}
              placeholder={t("new password placeholder")}
              showToggle
              showPass={showNewPass}
              onToggle={() => setShowNewPass(!showNewPass)}
            />
            <Input
              className="md:col-span-1"
              id="confirmNewPassword"
              lable={t("Confirm new password")}
              placeholder={t("Confirm new password placeholder")}
              showToggle
              showPass={showConfirmPass}
              onToggle={() => setShowConfirmPass(!showConfirmPass)}
            />
          </div>
          <div className="mt-10 flex flex-col md:flex-row gap-5 justify-between">
            <button
              type="button"
              className="text-main text-start"
              onClick={() => setOpen(true)}
            >
              {t("forget_password")}
            </button>
            <SubmitButton
              className="w-full md:w-fit px-8"
              name={t("save edit")}
            />
          </div>
        </form>
      </div>
    </>
  );
};

export default ChangePassword;
