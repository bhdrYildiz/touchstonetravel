export const tourPackages = [
  {
    key: "beauties",
    slug: "beauties-of-turkiye",
    nights: 7,
    days: 8,
    image: "/images/izmir.jpg",
    gallery: ["/images/istanbul/istanbul1.jpg", "/images/kapadokya/kapadokya3.jpg", "/images/izmir/izmir2.jpg", "/images/denizli/denizli2.jpg"],
  },
  {
    key: "istanbulCappadocia",
    slug: "istanbul-cappadocia",
    nights: 4,
    days: 5,
    image: "/images/kapadokya.jpg",
    gallery: ["/images/istanbul/istanbul2.jpg", "/images/istanbul/istanbul5.jpg", "/images/kapadokya/kapadokya3.jpg", "/images/balon2.jpg"],
  },
  {
    key: "magnificent",
    slug: "magnificent-turkiye",
    nights: 9,
    days: 10,
    image: "/images/denizli/denizli2.jpg",
    gallery: ["/images/kapadokya/kapadokya4.jpg", "/images/denizli/denizli3.jpg", "/images/izmir/izmir2.jpg", "/images/istanbul/istanbul1.jpg"],
  },
] as const;

export function packageDuration(template: string, { nights, days }: (typeof tourPackages)[number]) {
  return template.replace("{nights}", String(nights)).replace("{days}", String(days));
}
