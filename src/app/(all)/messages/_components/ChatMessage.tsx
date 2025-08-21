import { woman2 } from "@/assets";
import { cn } from "@/utils/cn";
import { CLASSNAME } from "@/utils/dtos";
import Image from "next/image";
import React from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import Msg from "./Msg";
import TextMessage from "./TextMessage";


const ChatMessage = ({ className }: CLASSNAME) => {
  const msgData = [
    {
      text: "السلام عليكم و رحمة الله",
      date: "منذ 3 دقائق",
      owner: true,
    },
    {
      text: "السلام عليكم و رحمة الله",
      date: "منذ 3 دقائق",
      owner: false,
    },
  ];
  return (
    <div className={cn("rounded-xl box-shadow overflow-hidden", className)}>
      {/* header */}
      <div className="h-14 bg-[#EEF2F5] flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-1.5">
          <div className="min-w-[30px] min-h-[30px] rounded-full relative">
            <div
              className={cn(
                "w-2 h-2 rounded-full border border-white absolute end-[-2px] top-1 z-10",
                true ? " bg-[#84E49F]" : "bg-[#D9D9D9]"
              )}
            />
            <Image
              src={woman2}
              alt="person image"
              fill
              loading="lazy"
              sizes="30px"
              className="rounded-full "
            />
          </div>
          <h3 className="desc-color text-sm ">{"عبدالله سليم"}</h3>
        </div>
        <button type="button" className="text-[#5E6C84] text-xl">
          <HiDotsHorizontal />
        </button>
      </div>
      <div className="flex flex-col gap-4 pt-8  h-[454px] md:h-[348px] overflow-y-scroll h-scroll px-4 md:px-8 bg-white">
        {msgData.map((msg, idx) => (
          <Msg {...msg} key={idx} />
        ))}
      </div>
      <TextMessage />
    </div>
  );
};

export default ChatMessage;
