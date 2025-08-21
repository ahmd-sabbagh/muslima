import { StaticImageData } from "next/image";

export interface CHILDREN {
  children: React.ReactNode;
}
export interface CLASSNAME {
  className?: string;
}

export interface COUNTREIS {
  name: string;
  code: string;
  flag: string;
  emoji: string;
}

export interface CARD {
  image: StaticImageData | string | undefined;
  name: string;
  adress: string;
  searching: string;
  date: string;
  numInmages: string;
}

export interface TAP {
  name: string;
  value: string;
}

export interface CHAT_ITEM {
  image:StaticImageData | string;
  name: string;
  message: string;
  status: boolean;
  time: string;
}