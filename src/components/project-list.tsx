"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, type CSSProperties } from "react";
import { projects, toneOf } from "@/lib/projects";

/**
 * Wide screens: a column of names; the one pointed at (or focused) colours the whole
 * page and shows its details on the right. Elsewhere: one full-width coloured block each.
 */
export function ProjectList() {
  const t = useTranslations("projects");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = document.documentElement.style;
    for (const [name, value] of Object.entries(toneOf(projects[active]))) {
      root.setProperty(name, value);
    }
  }, [active]);

  return (
    <ul className="relative wide:min-h-[calc(28vw+15rem)]">
      {projects.map((project, i) => {
        const { id, name = id } = project;
        const isActive = i === active;
        const links = [
          { label: t("website"), href: project.website },
          { label: t("demo"), href: project.demo },
          { label: "npm", href: project.npm },
          { label: t("source"), href: project.source },
        ].filter((link) => link.href);
        const pictures =
          id === "kipitidy"
            ? [{ src: "/projects/kipitidy.svg", className: "" }]
            : [
                { src: `/projects/${id}-light.webp`, className: "dark:hidden" },
                { src: `/projects/${id}-dark.webp`, className: "hidden dark:block" },
              ];

        return (
          <li
            key={id}
            style={toneOf(project) as CSSProperties}
            className="tone bg-ground px-5 py-12 text-ink sm:px-10 wide:bg-transparent wide:p-0 wide:text-inherit"
          >
            <h2 className="text-[clamp(3rem,16vw,7rem)] leading-none font-bold tracking-[-0.045em] wide:text-[clamp(2.25rem,min(5.6vw,(100dvh-16.25rem)/9.9),7rem)]">
              <a
                href={links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="inline-flex items-baseline gap-x-[0.22em] pb-[0.08em]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
                <img
                  src={`/logos/${id}.svg`}
                  alt=""
                  width={24}
                  height={24}
                  className="size-[0.7em] translate-y-[0.06em]"
                />
                <span className={`transition-opacity ${isActive ? "" : "wide:opacity-75"}`}>{name}</span>
                <span className="hidden text-xl font-normal tracking-normal wide:inline">
                  {t(`${id}.kind`)}
                </span>
              </a>
            </h2>

            <div
              className={`mt-6 flex flex-col gap-6 wide:absolute wide:top-2 wide:right-0 wide:mt-0 wide:w-[54%] ${isActive ? "" : "wide:invisible"}`}
            >
              {pictures.map((picture) => (
                // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
                <img
                  key={picture.src}
                  src={picture.src}
                  alt={id === "kipitidy" ? "" : t("pictureAlt", { name })}
                  width={1440}
                  height={900}
                  loading="lazy"
                  className={`h-auto w-full ${picture.className}`}
                />
              ))}
              <div className="grid gap-x-10 gap-y-3 xl:grid-cols-2">
                <p className="text-2xl leading-tight font-bold tracking-tight text-balance">
                  {t(`${id}.tagline`)}
                </p>
                <div className="flex flex-col gap-3">
                  <p className="max-w-[56ch] text-lg leading-snug">{t(`${id}.description`)}</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-1 text-lg">
                    {links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label}, ${name}`}
                        className="py-1 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
