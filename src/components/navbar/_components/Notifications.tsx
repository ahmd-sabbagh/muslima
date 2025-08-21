import { bell } from "@/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Notifications = () => {
  return (
    <Link href={""} className="block relative w-6 h-6">
      <div className=" absolute w-2 h-2 rounded-full bg-red top-0 start-1 z-10" />
      <Image src={bell} alt="bell icon" fill priority sizes="24px" />
    </Link>
  );
};

export default Notifications;
