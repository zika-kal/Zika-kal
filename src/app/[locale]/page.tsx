import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");
  return (
    <main className="min-h-screen bg-black p-10 text-white">
      <h1 className="text-4xl font-bold">{t("title")}</h1>
      <p className="mt-4">{t("description")}</p>
    </main>
  );
}
