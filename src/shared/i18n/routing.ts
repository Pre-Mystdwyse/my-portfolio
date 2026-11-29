import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ru"],
  defaultLocale: "en",
});
//тут по дефолту стоит параметр localePrefix: "always", который сообщает о необходимости префиксов /en и /ru в URL