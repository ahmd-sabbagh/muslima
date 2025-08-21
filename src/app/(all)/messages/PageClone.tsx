"use client";

import { woman2, woman3, woman4, woman5 } from "@/assets";
import { TabsNavbar } from "@/components";
import { CHAT_ITEM, TAP } from "@/utils/dtos";
import { useTranslations } from "next-intl";
import { useState } from "react";
import ChatTap from "./_components/ChatTap";
import ChatMessage from "./_components/ChatMessage";
import { useClickOutside } from "@/hooks/useOutsideClick";
import { cn } from "@/utils/cn";

const PageClone = () => {
  const [type, setType] = useState<string>("Inboxing");
  const [open, setOpen] = useState<boolean>(false);

  const t = useTranslations();
  const tabs: TAP[] = [
    {
      name: t("Inboxing"),
      value: "Inboxing",
    },
    {
      name: t("Sent"),
      value: "Sent",
    },
  ];
  const chatData: CHAT_ITEM[] = [
    {
      image: woman3,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: true,
      time: "منذ 3 دقائق",
    },
    {
      image: woman4,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: false,
      time: "منذ 3 دقائق",
    },
    {
      image: woman2,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: true,
      time: "منذ 3 دقائق",
    },
    {
      image: woman3,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: true,
      time: "منذ 3 دقائق",
    },
    {
      image: woman5,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: false,
      time: "منذ 3 دقائق",
    },
    {
      image: woman2,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: true,
      time: "منذ 3 دقائق",
    },
    {
      image: woman3,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: true,
      time: "منذ 3 دقائق",
    },
    {
      image: woman5,
      name: "عبدالله سليم",
      message: "هذا النص هو مثال لنص يمكن النص هو مثال لنص يمك",
      status: false,
      time: "منذ 3 دقائق",
    },
  ];
  const ref = useClickOutside<HTMLDivElement>(() => {
    setOpen(false);
  });
  return (
    <section className="min-h-[165px] pt-8">
      <div className="container">
        <div className="mt-8 grid lg:grid-cols-4 gap-5">
          <TabsNavbar
            state={type}
            setState={setType}
            tabs={tabs}
            className="!m-0 !w-full"
          />
        </div>
        <div className="mt-8 lg:grid lg:grid-cols-4 gap-5">
          <ChatTap data={chatData} setState={setOpen} />
          <div
            className={cn(
              "lg:col-span-3 lg:relative h-screen lg:h-fit w-full  top-0 start-0 z-[150]  px-5 lg:p-0 bg-black/40 lg:bg-transparent",
              open ? "fixed flex-c" : "hidden lg:block"
            )}
          >
            <div className="w-full" ref={ref}>
              <ChatMessage />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageClone;
