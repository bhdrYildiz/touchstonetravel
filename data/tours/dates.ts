// Swedish numeric dates use the YYYY-MM-DD order required by the search URL.
const travelDateFormat = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Istanbul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function todayForTravelSearch() {
  return travelDateFormat.format(new Date());
}
