import { useState } from "react";
import BookButton from "../shared/BookButton";
import NavigationLinks from "../shared/NavigationLinks";
import MobileHeader from "./MobileHeader";
import type { NavbarProps } from "../types";

type MobileNavbarProps = NavbarProps;

const MobileNavbar = ({
  searchQuery,
  setSearchQuery,
  isLanguageOpen,
  setIsLanguageOpen,
  params,
  navbar,
  locale,
}: MobileNavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const handleMobileMenuToggle = () => setIsMobileMenuOpen((prev) => !prev);

  const handleMobileServicesToggle = () =>
    setIsMobileServicesOpen((prev) => !prev);

  const handleLinkClick = () => setIsMobileMenuOpen(false);

  if (!isMobileMenuOpen) {
    return (
      <div className="lg:hidden">
        <div className="flex h-20 items-center justify-between">
          <MobileHeader
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            isLanguageOpen={isLanguageOpen}
            setIsLanguageOpen={setIsLanguageOpen}
            isMobileMenuOpen={isMobileMenuOpen}
            handleMobileMenuToggle={handleMobileMenuToggle}
            navbar={navbar}
            params={params}
            locale={locale}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] space-y-4 overflow-y-auto bg-[#4b2616] px-4 py-5 lg:hidden">
      <div className="flex items-center justify-between">
        <MobileHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isLanguageOpen={isLanguageOpen}
          setIsLanguageOpen={setIsLanguageOpen}
          isMobileMenuOpen={isMobileMenuOpen}
          handleMobileMenuToggle={handleMobileMenuToggle}
          navbar={navbar}
          params={params}
          locale={locale}
        />
      </div>

      <NavigationLinks
        variant="mobile"
        navbar={navbar}
        params={params}
        isServicesOpen={isMobileServicesOpen}
        onServicesToggle={handleMobileServicesToggle}
        onLinkClick={handleLinkClick}
      />

      <BookButton navbar={navbar} onLinkClick={handleLinkClick} />
    </div>
  );
};

export default MobileNavbar;
