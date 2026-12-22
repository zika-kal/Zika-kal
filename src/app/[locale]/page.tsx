import { useTranslations } from "next-intl";
import { ThemeSelector } from "@/components/theme-selector";

export default function Home() {
  const t = useTranslations("Home");
  return (
    <main className="min-h-screen bg-background p-10 text-foreground">
      <div className="mb-8 flex justify-end">
        <ThemeSelector />
      </div>
      <h1 className="text-4xl font-bold">{t("title")}</h1>
      <p className="mt-4">{t("description")}</p>
    </main>
  );
}
