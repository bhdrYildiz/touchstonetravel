import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { getPolicy, PolicyPage } from "../_components/PolicyPage";

const slug = "privacy-policy";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy-policy">) {
  const { lang, policy } = await getPolicy(params, slug);
  return {
    title: policy.title,
    description: policy.paragraphs[0],
    alternates: pageAlternates(lang, (locale) => sitePath(locale, slug)),
  };
}

export default async function Page({ params }: PageProps<"/[lang]/privacy-policy">) {
  const { lang } = await getPolicy(params, slug);
  return <PolicyPage lang={lang} slug={slug} />;
}
