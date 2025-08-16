"use client";
import { useState } from "react";
import useDeviceType from "@/hooks/useDeviceType";
import DesktopNavbar from "./DesktopNavbar/DesktopNavbar";
import MobileNavbar from "./MobileNavbar/MobileNavbar";
import type { Locale, NavbarData } from "./types";

type Props = {
  navbar: NavbarData;
  locale: Locale;
  params: { lang: string };
  deviceType: "mobile" | "desktop";
};

const Navbar = ({ navbar, locale, params, deviceType }: Props) => {
  const device = useDeviceType(deviceType);

  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navbarState = {
    navbar,
    locale,
    params,
    isLanguageOpen,
    setIsLanguageOpen,
    searchQuery,
    setSearchQuery,
  };

  return (
    <nav className="bg-[#4b2616]">
      <div className="container">
        {device === "desktop" ? (
          <DesktopNavbar {...navbarState} />
        ) : (
          <MobileNavbar {...navbarState} />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
