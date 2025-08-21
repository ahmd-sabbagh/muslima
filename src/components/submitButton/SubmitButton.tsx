import { cn } from "@/utils/cn";
import React from "react";
interface Props {
  className?: string;
  name: string;
}
const SubmitButton = ({ className, name }: Props) => {
  return (
    <button
      type="submit"
      className={cn("flex-c h-14 rounded-xl bg-main text-white font-bold",className ? className :"w-full")}
    >
      {name}
    </button>
  );
};

export default SubmitButton;
