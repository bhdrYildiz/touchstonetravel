import { getPolicy, PolicyPage } from "../_components/PolicyPage";

const slug = "cancellations-and-refunds";

export async function generateMetadata({ params }: PageProps<"/[lang]/cancellations-and-refunds">) {
  const { policy } = await getPolicy(params, slug);
  return { title: policy.title, description: policy.paragraphs[0] };
}

export default async function Page({ params }: PageProps<"/[lang]/cancellations-and-refunds">) {
  const { lang } = await getPolicy(params, slug);
  return <PolicyPage lang={lang} slug={slug} />;
}
