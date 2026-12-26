import type { IconType } from "react-icons";
import { FiChevronDown } from "react-icons/fi";

export type TravelQuestion = {
  title: string;
  description?: string;
  items?: readonly string[];
  lang?: string;
  Icon: IconType;
};

export function TravelFaq({ id, title, questions, openFirst = false }: {
  id: string;
  title: string;
  questions: TravelQuestion[];
  openFirst?: boolean;
}) {
  return (
    <section aria-labelledby={id} className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 id={id} className="scroll-mt-6 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h2>
        <div className="mt-5 divide-y divide-sand rounded-xl border border-sand px-4 sm:px-6">
          {questions.map(({ title: question, description, items, lang, Icon }, index) => (
            <details key={question} name={id} open={openFirst && index === 0} className="group animated-details">
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-3 font-semibold text-navy marker:content-none hover:text-navy/75 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy sm:text-lg [&::-webkit-details-marker]:hidden">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-navy/70" />
                {question}
                <FiChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
              </summary>
              <div lang={lang} className="max-w-prose pb-5 pl-8 leading-relaxed text-ink">
                {description && <p>{description}</p>}
                {items && (
                  <ul className="list-disc space-y-1 pl-5">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
