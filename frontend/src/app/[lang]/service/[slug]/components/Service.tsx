"use client";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ServiceData } from "../types";

type Props = {
  service: ServiceData[];
  params: { lang: string };
};

const Service = ({ service, params }: Props) => {
  const router = useRouter();
  const isRtl = params.lang === "ar";

  const {
    title = "",
    description = "",
    footer = "",
    service: services = [],
    backButton = "",
  } = service[0];

  const renderBulletPoints = (text?: string | null) => {
    if (!text) return null;

    return (
      <ul className={`space-y-1 ${isRtl ? "pr-8" : "pl-8"}`}>
        {text
          .split("\n")
          .filter((line) => line.trim())
          .map((line, index) => (
            <li key={index} className="list-disc text-[#1E1E1E] max-lg:text-sm">
              {line.trim().replace(/^-\s*/, "")}
            </li>
          ))}
      </ul>
    );
  };

  return (
    <div className="container py-4 lg:py-12">
      {backButton && (
        <button
          onClick={() => router.push(`/${params.lang}`)}
          className="group mb-8 flex cursor-pointer items-center gap-1 text-[#4B2615] lg:mb-[59px]"
        >
          {isRtl ? <ChevronRight /> : <ChevronLeft />}
          <span className="font-bold group-hover:underline">{backButton}</span>
        </button>
      )}

      {title && (
        <h1 className="mb-10 text-2xl font-medium text-[#4B2615] lg:mb-[80px] lg:text-[42px]">
          {title}
        </h1>
      )}

      {description && (
        <p className="mb-5 text-[#1E1E1E] lg:mb-[35px]">{description}</p>
      )}

      <div className="space-y-10 lg:space-y-[52px]">
        {services?.length > 0 &&
          services.map((item) => (
            <div key={item.id}>
              {item.heading && (
                <h2 className="mb-5 font-bold text-[#4B2615]">
                  {item.heading}
                </h2>
              )}

              <div
                className={`border-[#D9D9D99C] lg:px-9 ${
                  isRtl ? "border-r-3 pr-4" : "border-l-3 pl-4"
                }`}
              >
                {item.subHeading && (
                  <div className="mb-2 flex items-start gap-2">
                    <div className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-[2px] bg-[#4B2615]" />
                    <p className="font-bold text-[#1E1E1E] max-lg:text-sm">
                      {item.subHeading}
                    </p>
                  </div>
                )}

                {renderBulletPoints(item.description)}
              </div>
            </div>
          ))}
      </div>

      {footer && (
        <div className="mt-10 lg:mt-[70px]">
          <p className="text-[#1E1E1E] max-lg:text-sm">{footer}</p>
        </div>
      )}
    </div>
  );
};

export default Service;
