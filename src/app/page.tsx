import { redirect } from "next/navigation";
import { SITE } from "@/lib/seo/site";

export default function Root() {
  redirect(`/${SITE.defaultLocale}`);
}
