import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);

/*
обычный Link не знает о текущем языке. например если пользователь сидит на /ru, то может случиться такое, что его перекинет на /en

createNavigation(routing) создаёт умные обёртки:
  - Link автоматически подставляет текущий язык в URL, а ещё ему можно передать проп locale="ru", отчего он сам переключит на Русский язык, сохранив текущий путь
  - usePathname() возвращает чистый путь без префикса языка
  - useRouter() позволяет программно делать переходы и менять язык router.replace(pathname, { locale: "ru" })
*/