import { FiMail, FiPhone } from "react-icons/fi";
import { travelContact } from "@/data/contact";

export function TourContact({ id, title }: { id: string; title: string }) {
  return (
    <section aria-labelledby={id} className="border border-sand bg-white p-5 sm:p-6">
      <h2 id={id} className="text-xl font-bold">{title}</h2>
      <div className="mt-3 grid gap-1 text-sm font-semibold text-navy">
        <a href={travelContact.phoneHref} className="flex min-h-11 items-center gap-3 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
          <FiPhone aria-hidden="true" className="size-5 shrink-0 text-apricot" />{travelContact.phone}
        </a>
        <a href={`mailto:${travelContact.email}`} className="flex min-h-11 items-center gap-3 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
          <FiMail aria-hidden="true" className="size-5 shrink-0 text-apricot" /><span className="min-w-0 break-all">{travelContact.email}</span>
        </a>
      </div>
    </section>
  );
}
