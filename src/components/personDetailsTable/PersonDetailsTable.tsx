import { cn } from "@/utils/cn";
import React from "react";

interface PersonDetail {
  key: string;
  his_qualities: string;
  looking_for: string;
}

interface Props {
  title: string;
  qualitiesLabel: string;
  lookingForLabel: string;
  data: PersonDetail[];
  className?: string;
}

const PersonDetailsTable: React.FC<Props> = ({
  title,
  qualitiesLabel,
  lookingForLabel,
  data,
  className,
}) => {
  return (
    <div className={cn(className)}>
      <div className="grid grid-cols-3">
        <h4 className="title-color font-bold text-sm line-clamp-1 md:text-xl">{title}</h4>
        <p className="text-center desc-color text-sm md:text-base line-clamp-1">{qualitiesLabel}</p>
        <p className="text-center desc-color text-sm md:text-base line-clamp-1">{lookingForLabel}</p>
      </div>

      <div className="mt-2 md:mt-4">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="grid grid-cols-3 gap-[2px] md:gap-2 table-odd"
          >
            <div className="py-3 px-2 md:px-11 desc-color text-xs md:text-base">
              {item.key}
            </div>
            <div className="py-3 px-1 md:px-11 desc-color text-center text-xs md:text-base">
              {item.his_qualities}
            </div>
            <div className="py-3 px-1 md:px-11 desc-color text-center text-xs md:text-base">
              {item.looking_for}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PersonDetailsTable;
