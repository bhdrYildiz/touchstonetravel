import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/locales";

export function GET() {
  redirect(`/${defaultLocale}`);
}
