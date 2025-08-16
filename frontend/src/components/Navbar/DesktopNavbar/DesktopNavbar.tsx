import { useState } from "react";
import BookButton from "../shared/BookButton";
import LanguageDropdown from "../shared/LanguageDropdown";
import Logo from "../shared/Logo";
import NavigationLinks from "../shared/NavigationLinks";
import SearchForm from "../shared/SearchForm";
import SearchToggleButton from "./SearchToggleButton";
import type { NavbarProps } from "../types";

const DesktopNavbar = ({
  isLanguageOpen,
  setIsLanguageOpen,
  searchQuery,
  setSearchQuery,
  params,
  navbar,
  locale,
}: NavbarProps) => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearchToggle = () => {
    setIsSearchOpen((prev) => !prev);
  };

  const toggleServices = () => {
    setIsServicesOpen((prev) => !prev);
  };

  return (
    <div className="hidden h-20 items-center justify-between lg:flex">
      <Logo navbar={navbar} params={params} />

      <div className="flex items-center gap-[27px]">
        {!isSearchOpen ? (
          <NavigationLinks
            variant="desktop"
            navbar={navbar}
            params={params}
            isServicesOpen={isServicesOpen}
            onServicesToggle={toggleServices}
            onServicesMouseEnter={() => setIsServicesOpen(true)}
            onServicesMouseLeave={() => setIsServicesOpen(false)}
          />
        ) : (
          <SearchForm
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            setIsSearchOpen={setIsSearchOpen}
            navbar={navbar}
            locale={locale}
            params={params}
          />
        )}
      </div>

      <div className="hidden items-center space-x-4 lg:flex">
        <SearchToggleButton
          isOpen={isSearchOpen}
          onToggle={handleSearchToggle}
        />

        <LanguageDropdown
          isOpen={isLanguageOpen}
          setIsOpen={setIsLanguageOpen}
          navbar={navbar}
          params={params}
        />

        <BookButton navbar={navbar} />
      </div>
    </div>
  );
};

export default DesktopNavbar;
