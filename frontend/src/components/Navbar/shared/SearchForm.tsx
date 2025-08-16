import { useRef, useState, type ChangeEvent } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import useClickOutside from "@/hooks/useClickOutside";
import type { Locale, NavbarData } from "../types";

type Suggestion = {
  id: string;
  label: string;
  url: string;
  type: "Service";
};

type SearchFormProps = {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setIsSearchOpen?: (open: boolean) => void;
  navbar?: NavbarData;
  locale: Locale;
  params: { lang: string };
};

const SearchForm = ({
  searchQuery,
  setSearchQuery,
  setIsSearchOpen,
  navbar,
  locale,
  params,
}: SearchFormProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [showSuggestions, setShowSuggestions] = useState(false);

  const generateSearchSuggestions = (): Suggestion[] => {
    if (!navbar) return [];

    const suggestions: Suggestion[] = [];

    navbar.navLinks.forEach((link) => {
      link.subLinks.forEach((subLink) => {
        suggestions.push({
          id: `sub-${subLink.id}`,
          label: subLink.label,
          url: subLink.url,
          type: "Service",
        });
      });
    });

    return suggestions;
  };

  const allSuggestions = generateSearchSuggestions();
  const filteredSuggestions = searchQuery.trim()
    ? allSuggestions.filter((s) =>
        s.label.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : allSuggestions;

  const handleSuggestionClick = (suggestion: Suggestion) => {
    setSearchQuery(suggestion.label);
    setShowSuggestions(false);

    router.push(`/${params.lang}/${suggestion.url}`);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleInputFocus = () => {
    setShowSuggestions(true);
  };

  useClickOutside({
    ref,
    onClose: () => {
      setIsSearchOpen?.(false);
    },
  });

  return (
    <div className="relative" ref={ref}>
      <input
        type="text"
        value={searchQuery}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        className="h-10 w-full rounded-lg border border-white indent-12 text-white focus:outline-none lg:w-[403px]"
        autoFocus
        placeholder={locale.navbar.placeholder}
      />
      <Search className="absolute top-1/2 left-3 h-6 w-6 -translate-y-1/2 transform text-white" />

      {showSuggestions && (
        <>
          {filteredSuggestions.length > 0 ? (
            <div className="absolute top-full right-0 left-0 z-20 mt-2 max-h-60 overflow-y-auto rounded-lg bg-[#4b2616] shadow-xl">
              <div className="py-2">
                {filteredSuggestions.map((suggestion) => (
                  <button
                    key={suggestion.id}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="flex w-full items-center justify-between px-4 py-2 text-left text-white transition-colors hover:bg-[#5a2f1a]"
                  >
                    <span className="truncate">{suggestion.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="absolute top-full right-0 left-0 z-20 mt-2 rounded-lg bg-[#4b2616] p-4 shadow-xl">
              <p className="text-center text-[#cfc6c2]">
                {locale.navbar.noResults} "{searchQuery}"
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchForm;
