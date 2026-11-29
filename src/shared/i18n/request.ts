import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import { locale as getRootLocale } from "next/root-params";

export default getRequestConfig(async () => {
  //запрашиваю значеие папки [locale] из корня /app/[locale]/
  const candidate = await getRootLocale();

  //входит ли полученная строка в ["en", "ru"]
  const locale = hasLocale(routing.locales, candidate)
    ? candidate
    : routing.defaultLocale;

    return {
      locale,
      //подгружаю нужный словарь
      messages: (await import(`./dictionaries/${locale}.json`)).default,
    };
});