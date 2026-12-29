import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CopyButton } from "@/components/copy-button";
import { CONTACT_EMAIL, localeAlternates } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates: localeAlternates("/contact-me"),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  const [user, domain] = CONTACT_EMAIL.split("@");

  return (
    <main className="mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-center px-5 pt-10 pb-24 text-2xl leading-snug sm:px-10">
      <h1 className="font-bold">{t("title")}</h1>
      <p className="max-w-[44ch] text-balance">{t("intro")}</p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="mt-10 w-fit text-[min(11.5vw,8.25rem)] leading-none font-bold tracking-[-0.045em] decoration-[0.05em] underline-offset-[0.12em] hover:underline sm:text-[min(7.6vw,8.25rem)]"
      >
        {user}
        <wbr />@{domain}
      </a>
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-xl">
        <CopyButton text={CONTACT_EMAIL} />
        <div className="flex gap-x-8">
          <a
            href="https://www.linkedin.com/in/mathieu-hoyer-2601bb292/"
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/MatHoyer"
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
