import {
  IconBrandGithubFilled,
  IconBrandLinkedinFilled,
} from "@tabler/icons-react";
import { ReactElement } from "react";

interface LinksInterface {
  name: string;
  url: string;
  image: ReactElement;
}

const links: LinksInterface[] = [
  {
    name: "Github",
    url: "https://github.com/DiegoPowerDev",
    image: (
      <IconBrandGithubFilled className="h-5 w-5" />
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/diego-torres-developer",
    image: (
      <IconBrandLinkedinFilled className="h-5 w-5" />
    ),
  },
];

export default function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {links.map((e, i) => (
        <li key={i}>
          <a
            aria-label={e.name}
            href={e.url}
            target={e.url.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-200"
          >
            {e.image}
          </a>
        </li>
      ))}
    </ul>
  );
}
