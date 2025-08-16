import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { headers } from "next/headers";
import { getDictionary } from "./dictionaries";
import { getLayoutData } from "@/lib/getLayoutData";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

const dmsans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  variable: "--font-dmsans",
  preload: true,
  fallback: ["system-ui", "arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "IOTech Task",
  description: "IOTech Task",
  twitter: { title: "IOTech Task", description: "IOTech Task" },
  openGraph: { title: "IOTech Task", description: "IOTech Task" },
};

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const [params, headersList] = await Promise.all([props.params, headers()]);
  const [navbar, footer, locale] = await Promise.all([
    getLayoutData(
      params.lang,
      "navbar",
      "populate[logo]=true&populate[navLinks][populate][subLinks]=*&populate[language]=*&populate[button]=*",
    ),
    getLayoutData(params.lang, "footer", "populate=*"),
    getDictionary(params.lang),
  ]);

  const deviceType = headersList.get("x-device-type") as "mobile" | "desktop";
  const isRtl = params.lang === "ar";

  return (
    <html lang={params.lang} dir={isRtl ? "rtl" : "ltr"}>
      <body className={dmsans.variable}>
        <Navbar
          navbar={navbar}
          locale={locale}
          params={params}
          deviceType={deviceType}
        />

        {props.children}

        <Footer footer={footer} locale={locale} params={params} />
      </body>
    </html>
  );
}
