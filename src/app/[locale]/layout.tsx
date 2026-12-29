import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { createSiteMetadata, localeAlternates } from "@/lib/metadata";
import { getAppVersion } from "@/lib/version";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    ...(await createSiteMetadata(locale)),
    alternates: localeAlternates("/"),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <html lang={locale} className={familjen.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <NextIntlClientProvider>
            <div className="flex min-h-dvh flex-col">
              <SiteHeader />
              {children}
              <footer className="mx-auto flex w-full max-w-[110rem] flex-wrap gap-x-6 px-5 py-5 sm:px-10">
                <a
                  href="https://www.linkedin.com/in/mathieu-hoyer-2601bb292/"
                  className="underline-offset-4 hover:underline"
                >
                  LinkedIn
                </a>
                <a href="https://github.com/MatHoyer" className="underline-offset-4 hover:underline">
                  GitHub
                </a>
                <Link href="/privacy" className="underline-offset-4 hover:underline">
                  {t("privacy")}
                </Link>
                <span className="ml-auto">{getAppVersion()}</span>
              </footer>
            </div>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
