"use client";
import React, { useState } from "react";
import { Input, OpacityScreen, SubmitButton } from "@/components";
import Cont from "./Cont";
import { useTranslations } from "next-intl";
import { useClickOutside } from "@/hooks/useOutsideClick";
import { motion } from "framer-motion";

interface Props {
  state: boolean;
  setState: (vlaue: false) => void;
}

const ForgetPasswordModal = ({ state, setState }: Props) => {
  const t = useTranslations();
  const [type, setType] = useState<string>("email");
  const [showNewPass, setShowNewPass] = useState<boolean>(false);
  const [showConfirmPass, setShowConfirmPass] = useState<boolean>(false);
  const ref = useClickOutside<HTMLDivElement>(() => {
    setState(false);
  });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setType("password");
  };
  const onSubmitPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setState(false);
    setType("email");
  };
  return (
    <OpacityScreen className="flex-c px-5" state={state}>
      {type === "email" ? (
        <motion.div
          key="email"
          ref={ref}
          className="max-w-[429px] grow"
          initial={{ y: 20 }}
          animate={{
            y: [0, 10, 0, 5, 0],
          }}
          exit={{ y: 20, transition: { duration: 0.3 } }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
        >
          <Cont
            title={t("Password recovery")}
            description={t("Password recovery desc")}
          >
            <form onSubmit={onSubmit} className="mt-6 md:mt-10">
              <Input
                id="email"
                type="email"
                lable={t("email")}
                placeholder={t("email_placeholder")}
              />
              <SubmitButton className="w-full mt-4 md:mt-7" name={t("send")} />
            </form>
          </Cont>
        </motion.div>
      ) : (
        <motion.div
          ref={ref}
          key="password"
          className="max-w-[429px] grow"
          initial={{ y: 20 }}
          animate={{
            y: [0, 10, 0, 5, 0],
          }}
          exit={{ y: 20 }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
        >
          <Cont
            title={t("Password recovery")}
            description={t("Password recovery desc")}
          >
            <form onSubmit={onSubmitPassword} className="mt-6 md:mt-10">
              <Input
                id="newPassword"
                lable={t("new password")}
                placeholder={t("new password placeholder")}
                showToggle
                showPass={showNewPass}
                onToggle={() => setShowNewPass(!showNewPass)}
              />
              <Input
                className="mt-4"
                id="confirmNewPassword"
                lable={t("Confirm new password")}
                placeholder={t("Confirm new password placeholder")}
                showToggle
                showPass={showConfirmPass}
                onToggle={() => setShowConfirmPass(!showConfirmPass)}
              />
              <SubmitButton className="w-full mt-4 md:mt-7" name={t("send")} />
            </form>
          </Cont>
        </motion.div>
      )}
    </OpacityScreen>
  );
};

export default ForgetPasswordModal;
