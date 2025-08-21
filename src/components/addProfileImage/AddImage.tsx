"use client";

import { add_image } from "@/assets";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ChangeEvent, useState } from "react";

interface Props {
  page?: string;
}

const AddImage = ({ page }: Props) => {
  const t = useTranslations();
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
      setFile(selectedFile);
    }
  };
  return (
    <div>
      <label
        className={cn(
          "relative mx-auto flex-c cursor-pointer",
          !preview && "border border-dashed border-spacing-4 border-main-color",
          page ? "w-[98px] h-[98px] md:w-[263px] md:h-[271px] rounded-full md:rounded-lg overflow-hidden bg-[#72208D1A]":"w-[98px] h-[98px] rounded-full overflow-hidden"
        )}
        htmlFor="image"
      >
        <input
          type="file"
          className="hidden"
          id="image"
          onChange={handleImageChange}
        />
        {preview ? (
          <Image
            src={preview}
            alt="profile-image"
            fill
            loading="lazy"
            sizes="(max-width: 98px) 98px"
            className="object-cover"
          />
        ) : (
          <div className="w-[26px] h-[26px] relative">
            <Image
              src={add_image}
              alt="add image"
              priority
              fill
              sizes="(max-width: 26px) 26px"
            />
          </div>
        )}
      </label>
      <p className="text-main text-sm text-center mt-[5px]">
        {t("Add a photo")}
      </p>
    </div>
  );
};

export default AddImage;
