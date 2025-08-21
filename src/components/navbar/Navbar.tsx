import React from "react";

import { getLocale } from "next-intl/server";
import NavbarClone from "./NavbarClone";

const Navbar = async () => {
  const lang = await getLocale();

  return <NavbarClone lang={lang} />;
};

export default Navbar;
