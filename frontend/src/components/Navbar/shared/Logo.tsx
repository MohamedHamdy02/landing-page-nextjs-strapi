import Image from "next/image";
import Link from "next/link";
import type { NavbarData } from "../types";

type LogoProps = {
  navbar: NavbarData;
  params: { lang: string };
};

const Logo = ({ navbar, params }: LogoProps) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";

  const logoUrl = navbar?.logo?.url;
  const altText = navbar?.logo?.alternativeText || "Logo";

  return (
    <Link href={`/${params.lang}`}>
      {logoUrl ? (
        <div className="flex h-10 w-10 items-center justify-center">
          <Image
            src={`${baseUrl}${logoUrl}`}
            alt={altText}
            width={100}
            height={100}
            className="h-full w-full object-contain"
            priority
          />
        </div>
      ) : (
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
          <div className="font-bold text-black">L</div>
        </div>
      )}
    </Link>
  );
};

export default Logo;
