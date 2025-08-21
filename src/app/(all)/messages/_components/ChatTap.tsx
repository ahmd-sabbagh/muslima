import { cn } from "@/utils/cn";
import { CHAT_ITEM } from "@/utils/dtos";
import Image from "next/image";
import React from "react";

interface Props {
  data: CHAT_ITEM[];
  className?: string;
  setState: (value: boolean) => void;
}

const ChatTap: React.FC<Props> = ({ data, className,setState }) => {
  return (
    <div
      className={cn(
        "p-[14px] rounded-xl box-shadow flex flex-col gap-2 h-[390px] md:h-[461px] overflow-scroll h-scroll",
        className
      )}
    >
      {data.map((item, idx) => (
        <div
          key={idx}
          className="pb-3 flex items-center gap-7 lg:gap-1.5 [&:not(:last-child)]:border-b border-black/10 cursor-pointer"
          onClick={() => setState(true)}
        >
          {/* Image */}
          <div className="min-w-[45px] min-h-[45px] rounded-full relative">
            <div
              className={cn(
                "w-2 h-2 rounded-full border border-white absolute end-0 top-1 z-10",
                item.status ? " bg-[#84E49F]" : "bg-[#D9D9D9]"
              )}
            />
            <Image
              src={item.image}
              alt="person image"
              fill
              loading="lazy"
              sizes="45px"
              className="rounded-full "
            />
          </div>
          {/* Text */}
          <div className="flex items-start gap-4 justify-between grow">
            <div>
              <h3 className="desc-color text-sm ">{item.name}</h3>
              <p className=" line-clamp-1 text-[10px] text-[#5A7184] mt-.5">
                {item.message}
              </p>
            </div>
            <div className="text-[#5A7184] text-[8px] min-w-fit">
              {item.time}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatTap;
