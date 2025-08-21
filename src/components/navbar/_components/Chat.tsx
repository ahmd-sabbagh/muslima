import { bell, chat_icon } from "@/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Chat = () => {
  return (
    <Link href={"/messages"} className="block relative w-6 h-6">
      <div className=" absolute w-2 h-2 rounded-full bg-red top-0 start-0 z-10" />
      <Image src={chat_icon} alt="chat icon" fill priority sizes="24px" />
    </Link>
  );
};

export default Chat;
