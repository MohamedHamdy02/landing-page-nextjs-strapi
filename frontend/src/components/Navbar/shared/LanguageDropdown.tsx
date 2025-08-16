import { useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import useClickOutside from "@/hooks/useClickOutside";
import type { NavbarData } from "../types";

type LanguageDropdownProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  navbar: NavbarData;
  params: { lang: string };
};

const LanguageDropdown = ({
  isOpen,
  setIsOpen,
  navbar,
  params,
}: LanguageDropdownProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const currentLanguage = navbar?.language?.find(
    (lang) => lang.url.toLowerCase() === params.lang.toLowerCase(),
  )?.label;

  const handleSelect = (langUrl: string) => {
    const newLangPath = pathname.replace(params.lang, langUrl.toLowerCase());
    router.replace(newLangPath, { scroll: false });
    setIsOpen(false);
  };

  useClickOutside({ ref, onClose: () => setIsOpen(false) });

  return (
    <div ref={ref} className="relative" onClick={() => setIsOpen(!isOpen)}>
      <button className="flex cursor-pointer items-center gap-1 font-medium text-white hover:underline">
        {currentLanguage}
        <ChevronDown className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 z-10 rounded-lg bg-[#4b2616] py-2 shadow-xl">
          <ul className="space-y-1">
            {navbar?.language?.map((lang) => (
              <li key={lang.id}>
                <button
                  onClick={() => handleSelect(lang.url)}
                  className="block w-full cursor-pointer px-4 py-2 text-left text-white hover:underline"
                >
                  {lang.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
