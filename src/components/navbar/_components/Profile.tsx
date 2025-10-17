import { profile_default } from "@/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoMdArrowDropdown } from "react-icons/io";

const Profile = () => {
  return (
    <Link href={"/profile"} className="flex items-center gap-5 p-[6px] border border-color rounded-[50px] bg-white">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 relative rounded-full overflow-hidden">
          <Image
            src={profile_default}
            alt="profile image"
            fill
            sizes="32px"
            loading="lazy"
          />
        </div>
        <div className="text-gray">{"عبدالله سليم"}</div>
      </div>
      <div className="desc-color text-xl">
        <IoMdArrowDropdown />
      </div>
    </Link>
  );
};

export default Profile;
