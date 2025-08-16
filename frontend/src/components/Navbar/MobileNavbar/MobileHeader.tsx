import LanguageDropdown from "../shared/LanguageDropdown";
import Logo from "../shared/Logo";
import MenuToggleButton from "../shared/MenuToggleButton";
import SearchForm from "../shared/SearchForm";
import type { Locale, NavbarData } from "../types";

type MobileHeaderProps = {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isLanguageOpen: boolean;
  setIsLanguageOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  handleMobileMenuToggle: () => void;
  navbar: NavbarData;
  params: { lang: string };
  locale: Locale;
};

const MobileHeader = ({
  searchQuery,
  setSearchQuery,
  isLanguageOpen,
  setIsLanguageOpen,
  isMobileMenuOpen,
  handleMobileMenuToggle,
  navbar,
  params,
  locale,
}: MobileHeaderProps) => {
  return (
    <>
      <Logo navbar={navbar} params={params} />

      <SearchForm
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        navbar={navbar}
        locale={locale}
        params={params}
      />

      <LanguageDropdown
        isOpen={isLanguageOpen}
        setIsOpen={setIsLanguageOpen}
        navbar={navbar}
        params={params}
      />

      <MenuToggleButton
        isOpen={isMobileMenuOpen}
        onToggle={handleMobileMenuToggle}
      />
    </>
  );
};

export default MobileHeader;
