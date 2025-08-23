"use client";
import { logo } from "@/assets";
import { OpacityScreen } from "@/components";
import ProfileWidget from "@/components/profileWidget/ProfileWidget";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { IoIosArrowBack, IoIosClose } from "react-icons/io";

interface Props {
  state: boolean;
  setState: (value: boolean) => void;
}

const NavLinks = ({ state, setState }: Props) => {
  const t = useTranslations();
  const pathname = usePathname();
  const links = [
    {
      name: t("Home"),
      href: "/",
    },
    {
      name: t("Online now"),
      href: "",
    },
    {
      name: t("Partners"),
      href: "",
    },
    {
      name: t("Activity"),
      href: "",
    },
  ];
  return (
    <>
      <OpacityScreen state={state} setState={setState} />
      <nav
        className="nav-clip absolute lg:relative w-full lg:w-fit z-[250] top-0 start-0 bg-white shadow-md lg:shadow-none lg:bg-transparent px-6 py-[30px] lg:p-0 transition-all duration-500"
        style={{
          clipPath: (state && "polygon(0 0, 100% 0, 100% 100%, 0 100%)") || "",
        }}
      >
        <div className="lg:hidden flex items-center justify-between">
          <Link href={"/"} className="block relative w-[104px] h-[34px]">
            <Image
              src={logo}
              alt="logo"
              fill
              priority
              sizes="(min-width: 768px) 132px, 104px"
            />
          </Link>
          <button
            type="button"
            className="w-6 h-6 flex-c bg-[#DDDFDF] text-xl rounded-full"
            onClick={() => setState(false)}
          >
            <IoIosClose />
          </button>
        </div>
        <div className="flex flex-col lg:flex-row mt-10 lg:m-0 lg:items-center gap-10 xl:gap-16">
          {links.map((link, idx) => (
            <Link
              href={link.href}
              key={idx}
              className={cn(
                "flex items-center justify-between",
                link.href === pathname ? "text-main font-bold" : "text-gray"
              )}
              onClick={() => setState(false)}
            >
              <span>{link.name}</span>
              <span className=" text-[#141F1F] lg:hidden ltr:rotate-180">
                <IoIosArrowBack />
              </span>
            </Link>
          ))}
        </div>
        <div className="lg:hidden mt-10 flex items-center justify-between">
          <ProfileWidget setState={setState} />
          <span className=" text-[#141F1F] lg:hidden ltr:rotate-180">
            <IoIosArrowBack />
          </span>
        </div>
      </nav>
    </>
  );
};

export default NavLinks;
