import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TextPage } from "@/components/text-page";
import { CONTACT_EMAIL, localeAlternates } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });

  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates: localeAlternates("/privacy"),
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("privacy");

  return (
    <TextPage title={t("title")}>
      <p>{t("intro")}</p>
      <p>{t("contact")}</p>
      <p>{t("links")}</p>
      <p>
        {t("questions")}{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline decoration-2 underline-offset-4 hover:decoration-4">
          {CONTACT_EMAIL}
        </a>
      </p>
    </TextPage>
  );
}
