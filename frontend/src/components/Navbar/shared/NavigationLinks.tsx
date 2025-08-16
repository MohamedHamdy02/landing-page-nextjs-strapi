import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { NavbarData, SubLink } from "../types";

type Props = {
  variant?: "desktop" | "mobile";
  onLinkClick?: () => void;
  navbar: NavbarData;
  params: { lang: string };
  isServicesOpen?: boolean;
  onServicesToggle?: () => void;
  onServicesMouseEnter?: () => void;
  onServicesMouseLeave?: () => void;
};

const IconToggle = ({ isOpen }: { isOpen: boolean }) =>
  isOpen ? (
    <ChevronUp className="h-4 w-4" />
  ) : (
    <ChevronDown className="h-4 w-4" />
  );

const NavigationLinks = ({
  variant = "desktop",
  onLinkClick,
  navbar,
  params,
  isServicesOpen = false,
  onServicesToggle,
  onServicesMouseEnter,
  onServicesMouseLeave,
}: Props) => {
  const linkClasses = {
    desktop: "text-white hover:underline",
    mobile: "block text-sm text-white hover:underline",
  };

  const renderSubLinks = (subLinks: SubLink[]) => (
    <ul className="space-y-2">
      {subLinks.map((subLink) => (
        <li key={subLink.id}>
          <Link
            href={`/${params.lang}/${subLink.url}`}
            className="block rounded py-2 text-[#cfc6c2] hover:underline"
            onClick={onLinkClick}
          >
            {subLink.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {navbar.navLinks.map((link) => {
        const hasSubLinks = link.subLinks.length > 0;

        if (hasSubLinks) {
          if (variant === "desktop") {
            return (
              <div
                key={link.id}
                className="relative"
                onMouseEnter={onServicesMouseEnter}
                onMouseLeave={onServicesMouseLeave}
              >
                <div className="flex cursor-pointer items-center gap-1 text-white hover:underline">
                  {link.label}
                  <IconToggle isOpen={isServicesOpen} />
                </div>

                {isServicesOpen && (
                  <div className="absolute top-full left-0 z-10 w-80 rounded-2xl bg-[#4b2616] px-6 py-4 shadow-xl">
                    {renderSubLinks(link.subLinks)}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div key={link.id}>
              <button
                onClick={onServicesToggle}
                className="flex w-full cursor-pointer items-center justify-between text-sm text-white hover:underline"
                aria-expanded={isServicesOpen}
              >
                <span>{link.label}</span>
                <IconToggle isOpen={isServicesOpen} />
              </button>

              {isServicesOpen && (
                <div className="mt-4 ml-2 space-y-4">
                  {link.subLinks.map((subLink) => (
                    <Link
                      key={subLink.id}
                      href={subLink.url}
                      className="block text-sm text-[#cfc6c2] hover:underline"
                      onClick={onLinkClick}
                    >
                      {subLink.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={link.id}
            href={link.url || "#"}
            className={linkClasses[variant]}
            onClick={onLinkClick}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
};

export default NavigationLinks;
