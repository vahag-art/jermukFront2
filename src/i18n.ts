import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";

const locales = ["hy", "en", "ru"];

export default getRequestConfig(async ({ locale } : any) => {
  if (!locales.includes(locale as any)) notFound();

  return {
    locale,
  };
});