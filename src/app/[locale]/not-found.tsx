import { useTranslations } from "next-intl";
import { TextPage } from "@/components/text-page";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <TextPage title={t("title")}>
      <p>{t("description")}</p>
      <p>
        <Link href="/" className="font-bold underline decoration-2 underline-offset-4 hover:decoration-4">
          {t("home")}
        </Link>
      </p>
    </TextPage>
  );
}
