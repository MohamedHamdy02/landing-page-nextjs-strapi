export const i18n = {
  locales: ["en", "ar"],
  defaultLocale: "en",
  localeDetection: true,
};

export type Locale = (typeof i18n)["locales"];
