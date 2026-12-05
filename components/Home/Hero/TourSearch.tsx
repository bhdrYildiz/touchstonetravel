import { messages, type Locale } from "@/i18n/locales";
import { destinations } from "@/data/tours";
import { SearchDates, SearchSelect } from "./SearchControls";

const field =
  "min-w-0 border border-neutral-200 bg-white/55 px-3 pt-2.5 lg:border-0 lg:border-l lg:bg-transparent";

export function TourSearch({ lang }: { lang: Locale }) {
  const copy = messages[lang].search;

  return (
    <form
      id="tour-search"
      action={`/${lang}/tours`}
      aria-label={copy.submit}
      className="mx-auto mt-8 grid max-w-5xl gap-2.5 border border-neutral-200 bg-off-white p-3 text-left text-ink shadow-xl sm:mt-10 sm:grid-cols-2 sm:gap-3 sm:p-4 lg:grid-cols-[1.15fr_2fr_1.15fr_auto] lg:items-stretch lg:gap-0"
    >
      <div className={`${field} lg:border-l-0`}>
        <SearchSelect
          label={copy.destination}
          name="destination"
          placeholder={copy.allDestinations}
          options={Object.entries(destinations).map(([value, labels]) => ({ value, label: labels[lang] }))}
        />
      </div>

      <div className={`${field} flex flex-col justify-center py-2.5 sm:col-span-2 sm:row-start-2 lg:col-span-1 lg:row-start-auto`}>
        <SearchDates lang={lang} start={copy.start} end={copy.end} choose={copy.chooseDate}
          clear={copy.clearDates} done={copy.doneDates} />
      </div>

      <div className={field}>
        <SearchSelect
          label={copy.guests}
          name="guests"
          placeholder={copy.selectGuests}
          options={Array.from({ length: 12 }, (_, index) => ({
            value: String(index + 1),
            label: String(index + 1),
          }))}
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary min-h-13 cursor-pointer gap-3 px-5 whitespace-nowrap sm:col-span-2 lg:col-span-1 lg:ml-2 lg:self-center"
      >
        {copy.submit}
        <span aria-hidden="true" className="text-lg leading-none">→</span>
      </button>
    </form>
  );
}
