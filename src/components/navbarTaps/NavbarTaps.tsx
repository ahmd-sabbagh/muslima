import React from "react";
import { cn } from "@/utils/cn";
import { TAP } from "@/utils/dtos";



interface Props {
  state: string;
  setState: (value: string) => void;
  tabs: TAP[];
  className?: string;
}

const TabsNavbar: React.FC<Props> = ({ state, setState, tabs, className }) => {
  return (
    <div
      className={cn(
        "bg-white rounded-xl border border-[#F0F2F5] box-shadow p-1 md:w-fit flex items-center gap-1 mt-8 sm:mt-12",
        className
      )}
    >
      {tabs.map((tab, idx) => (
        <button
          type="button"
          key={idx}
          className={cn(
            "flex-c py-3 px-3 md:px-6 rounded-xl text-sm sm:text-base grow transition",
            state === tab.value
              ? "bg-main text-white font-bold"
              : "text-gray opacity-40 hover:opacity-70"
          )}
          onClick={() => setState(tab.value)}
        >
          {tab.name}
        </button>
      ))}
    </div>
  );
};

export default TabsNavbar;
