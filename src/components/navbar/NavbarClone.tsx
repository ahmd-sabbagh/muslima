"use client";
import Logo from "./_components/Logo";
import NavLinks from "./_components/NavLinks";
import Notifications from "./_components/Notifications";
import Chat from "./_components/Chat";
import Profile from "./_components/Profile";
import Language from "./_components/Language";
import { useState } from "react";
import { CgMenuRightAlt } from "react-icons/cg";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";
import Image from "next/image";
import { header_bg } from "@/assets";

interface Props {
  lang: string;
}

const NavbarClone = ({ lang }: Props) => {
  const [open, setOpen] = useState<boolean>(false);
  const pathname = usePathname();
  return (
    <section
      className={cn(
        "py-4",
        pathname === "/"
          ? "bg-white/25 absolute top-0 start-0 w-full backdrop-blur-[2px] z-[100]"
          : "relative"
      )}
    >
      {pathname !== "/" && (
        <Image
          src={header_bg}
          alt="header bg"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center -z-10 opacity-30"
        />
      )}
      <div className="container">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8 xl:gap-[95px]">
            <Logo />
            <NavLinks state={open} setState={setOpen} />
          </div>
          <div className="flex items-center gap-5">
            <Notifications />
            <Chat />
            <div className="hidden lg:block">
              <Profile />
            </div>
            <div>
              <Language lang={lang} />
            </div>
            <div className="lg:hidden flex-c">
              <button
                type="button"
                className="rtl:rotate-180 text-2xl text-[#4F4F4F]"
                onClick={() => setOpen(true)}
              >
                <CgMenuRightAlt />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NavbarClone;
