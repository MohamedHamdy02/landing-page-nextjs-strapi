"use client";
import Form from "./Form";
import Contact from "./Contact";
import type { FooterData, FooterLocale } from "./types";

type Props = {
  footer: FooterData;
  locale: FooterLocale;
  params: { lang: string };
};

export default function Footer({ footer, locale, params }: Props) {
  const isRtl = params.lang === "ar";

  return (
    <footer className="mt-7 bg-[#4B2615] py-[57px] text-white max-lg:py-10">
      <div className="container">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-end lg:gap-[43px]">
          <Form isRtl={isRtl} footer={footer} locale={locale} />
          <Contact footer={footer} />
        </div>

        <hr className="my-6 border-white" />

        <div className="flex flex-col items-center justify-between gap-4 max-lg:text-sm lg:flex-row">
          <nav className="flex flex-wrap gap-4 lg:gap-8">
            {footer?.footerLinks?.map((link) => (
              <a key={link.id} href={link.url} className="hover:underline">
                {link.label}
              </a>
            ))}
          </nav>
          <p>{footer?.copyRight}</p>
        </div>
      </div>
    </footer>
  );
}
