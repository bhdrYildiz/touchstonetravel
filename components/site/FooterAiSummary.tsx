import { RiOpenaiLine } from "react-icons/ri";
import { SiClaude, SiGooglegemini } from "react-icons/si";
import { brandUrl } from "@/data/brand";
import type { Locale, messages } from "@/i18n/locales";

const iconLink = "grid size-11 place-items-center rounded-md border border-off-white/25 text-off-white hover:border-apricot hover:text-apricot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-off-white";

export function FooterAiSummary({ copy }: { copy: (typeof messages)[Locale]["footer"]["aiSummary"] }) {
  const prompt = copy.prompt.replace("{site}", brandUrl);
  const query = encodeURIComponent(prompt);
  const assistants = [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${query}`, Icon: RiOpenaiLine },
    { name: "Claude", href: `https://claude.ai/new?q=${query}`, Icon: SiClaude },
    { name: "Gemini", href: `https://gemini.google.com/app?q=${query}`, Icon: SiGooglegemini },
  ];

  return (
    <div id="footer-ai-summary" className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
      <p className="font-semibold text-off-white">{copy.title}</p>
      <ul className="flex items-center gap-1" aria-label={copy.title}>
        {assistants.map(({ name, href, Icon }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className={iconLink}>
              <Icon aria-hidden="true" className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
