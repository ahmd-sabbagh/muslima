import { heart_solid } from "@/assets";
import Image from "next/image";
import React from "react";

const AddFavorite = () => {
  return (
    <button
      type="button"
      className="block w-[34px] h-[34px] md:h-[51px] md:w-[51px] bg-white rounded-full box-shadow flex-c"
    >
      <div className="relative w-4 md:w-6 h-[13px] md:h-[19px]">
        <Image
          src={heart_solid}
          alt="heart icon"
          loading="lazy"
          fill
          sizes="(min-width: 768px) 24px, 16px"
        />
      </div>
    </button>
  );
};

export default AddFavorite;
