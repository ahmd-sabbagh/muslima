import { header_footer_web } from "@/assets";
import React from "react";
import Logo from "../navbar/_components/Logo";
import Links from "./_components/Links";
import SocialLinks from "./_components/SocialLinks";
import MailingList from "../mailingList/MailingList";
import { useTranslations } from "next-intl";
import { MobileSocialIcons } from "@/components";

const Footer = () => {
  const t = useTranslations();
  return (
    <>
      <MobileSocialIcons />
      <section className="relative mt-11 md:mt-24">
        <div
          className=" absolute bottom-0 w-full h-[242px] md:h-[349px] bg-cover bg-center z-[-1]"
          style={{ backgroundImage: `url(${header_footer_web.src})` }}
        />
        <div className="container">
          <MailingList className="mb-4 md:mb-[74px]" />
          <div className="py-6">
            <div className="flex items-center justify-between">
              <Logo />
              <div className="hidden sm:block">
                <Links className="gap-4" />
              </div>
              <SocialLinks className="gap-4" />
            </div>
            <div className="mt-5 sm:hidden">
              <Links />
            </div>
          </div>
          <div className="py-6 border-t border-color text-center text-sm text-main">
            {t("copy right")}
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
