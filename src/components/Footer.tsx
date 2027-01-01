import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, mailtoHref } from "@/content/site";

const links = [
  { label: "Email", href: mailtoHref(), icon: Mail, external: false },
  { label: "LinkedIn", href: PROFILE.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", href: PROFILE.github, icon: Github, external: true },
];

const Footer = () => (
  <footer className="px-5 pb-10 pt-4 sm:px-8">
    <div className="section-container flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-slate-100">{PROFILE.name}</p>
        <p className="mt-1 text-sm text-slate-400">
          {PROFILE.role}, {PROFILE.timezone}. © {new Date().getFullYear()}
        </p>
      </div>
      <ul className="flex items-center gap-1">
        {links.map(({ label, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
