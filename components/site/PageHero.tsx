import Image from "next/image";
import type { ReactNode } from "react";
import { FiArrowDown } from "react-icons/fi";

type PageHeroProps = {
  title: string;
  description: string;
  action: { href: string; label: string };
  image: { src: string; alt?: string };
  breadcrumb?: ReactNode;
  underlineTitle?: boolean;
};

export function PageHero({ title, description, action, image, breadcrumb, underlineTitle = false }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="border-b border-sand bg-white px-5 py-8 sm:px-8 lg:py-12">
      <div className="mx-auto grid max-w-7xl items-start lg:grid-cols-[1fr_1.15fr]">
        <div className="min-h-[25rem] min-w-0 py-6 sm:min-h-[22rem] lg:min-h-0 lg:py-8 lg:pr-12">
          {breadcrumb ?? <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-apricot" />}
          <h1 id="page-title" className="max-w-lg text-4xl font-bold leading-[0.98] tracking-tight text-navy sm:text-6xl lg:text-[clamp(3.25rem,5vw,4.5rem)]">
            {underlineTitle ? <span className="blog-title-underline">{title}</span> : title}
          </h1>
          <p className="mt-5 max-w-prose text-base leading-relaxed text-ink sm:text-lg">{description}</p>
          <a href={action.href} className="btn btn-primary mt-6 gap-3">
            {action.label}<FiArrowDown aria-hidden="true" />
          </a>
        </div>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand lg:aspect-auto lg:h-[28rem]">
          <Image data-page-cover="" src={image.src} alt={image.alt ?? ""} fill preload sizes="(min-width: 1280px) 690px, (min-width: 1024px) 55vw, 100vw" className="photo-fade-in object-cover object-center" />
        </div>
      </div>
    </section>
  );
}
