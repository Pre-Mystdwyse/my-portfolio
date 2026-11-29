import createMiddleware from "next-intl/middleware";
// Direct import to prevent pulling next/root-params into proxy
import { routing } from "./src/shared/i18n/routing";

export default createMiddleware(routing);

export const config = {
  /*
  перехватываю все пути, кроме: /api; /trpc;
  системных папок /_next; /_vercel;
  файлов с точкой в имени favicon.ico logo.svg
  */
 matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};