"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { Link, usePathname } from "@/i18n/navigation";

const link = "py-2 underline-offset-4 hover:underline aria-[current=page]:underline";

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const other = useLocale() === "fr" ? "en" : "fr";
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="mx-auto flex w-full max-w-[110rem] flex-wrap items-center gap-x-3 px-5 py-4 text-[0.9375rem] sm:gap-x-6 sm:px-10 sm:text-lg">
      <Link href="/" className={`${link} mr-auto font-bold`}>
        Mathieu Hoyer
      </Link>
      <nav aria-label={t("label")} className="flex gap-x-3 sm:gap-x-6">
        {(["/profile", "/contact-me"] as const).map((href) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className={link}
          >
            {t(href === "/profile" ? "about" : "contact")}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-x-1 sm:ml-0 sm:gap-x-4">
        <Link href={pathname} locale={other} hrefLang={other} lang={other} className={link}>
          <span className="uppercase sm:hidden">{other}</span>
          <span className="hidden sm:inline">{other === "fr" ? "Français" : "English"}</span>
        </Link>
        <button
          type="button"
          aria-label={t("theme")}
          title={t("theme")}
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="-mr-2.5 grid size-11 cursor-pointer place-items-center"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-6 transition-transform duration-300 dark:rotate-180"
          >
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M12 2a10 10 0 0 1 0 20Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
}
