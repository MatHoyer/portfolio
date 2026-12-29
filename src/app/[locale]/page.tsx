import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectList } from "@/components/project-list";
import { createSiteMetadata, localeAlternates, localeCanonical } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    ...(await createSiteMetadata(locale)),
    alternates: {
      canonical: localeCanonical(locale, "/"),
      ...localeAlternates("/"),
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");

  return (
    <main className="mx-auto w-full max-w-[110rem] flex-1 wide:px-10">
      <h1 className="max-w-[44ch] px-5 pt-6 pb-2 text-2xl leading-snug text-balance sm:px-10 wide:px-0 wide:pt-4 wide:pb-8">
        {t("intro")}
      </h1>
      <ProjectList />
    </main>
  );
}
