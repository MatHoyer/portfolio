import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TextPage } from "@/components/text-page";
import { Link } from "@/i18n/navigation";
import { localeAlternates } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates: localeAlternates("/profile"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");

  return (
    <TextPage title={t("title")}>
      <p>{t("work")}</p>
      <p>{t("school")}</p>
      <p>
        {t.rich("kipit", {
          lab: (chunks) => (
            <a href="https://kipit-labs.github.io" className="font-bold underline decoration-2 underline-offset-4 hover:decoration-4">
              {chunks}
            </a>
          ),
        })}
      </p>
      <p>
        {t.rich("showmiere", {
          show: (chunks) => (
            <a href="https://showmiere.fr" className="font-bold underline decoration-2 underline-offset-4 hover:decoration-4">
              {chunks}
            </a>
          ),
        })}
      </p>
      <p>
        <Link href="/contact-me" className="font-bold underline decoration-2 underline-offset-4 hover:decoration-4">
          {t("contact")}
        </Link>
      </p>
    </TextPage>
  );
}
