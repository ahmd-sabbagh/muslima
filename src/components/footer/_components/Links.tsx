"use client"
import { cn } from "@/utils/cn";
import { CLASSNAME } from "@/utils/dtos";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Links = ({ className }: CLASSNAME) => {
  const t = useTranslations();
  const pathname = usePathname()
  const links = [
    {
      name: t("Home"),
      href: "/",
    },
    {
      name: t("Online now"),
      href: "/online",
    },
    {
      name: t("Partners"),
      href: "/partners",
    },
    {
      name: t("Activity"),
      href: "/activity",
    },
  ];
  return (
    <div
      className={cn("flex items-center justify-between lg:gap-16", className)}
    >
      {links.map((link, idx) => (
        <Link
          href={link.href}
          key={idx}
          className={cn(
          "text-sm md:text-base",  link.href === pathname ? "text-main font-bold" : "text-gray"
          )}
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
};

export default Links;
