export type NavbarProps = {
  navbar: NavbarData;
  isLanguageOpen: boolean;
  setIsLanguageOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  params: { lang: string };
  locale: Locale;
};

export type Locale = {
  navbar: {
    placeholder: string;
    noResults: string;
  };
};

export type NavbarData = {
  navLinks: NavLink[];
  button: Button;
  language: Language[];
  logo: Logo;
};

export type NavLink = {
  id: number;
  label: string;
  url: string | null;
  subLinks: SubLink[];
};

export type SubLink = {
  id: number;
  label: string;
  url: string;
};

export type Language = {
  id: number;
  label: string;
  url: string;
};

export type Button = {
  name: string;
  url: string;
};

export type Logo = {
  url: string;
  alternativeText: string;
};
