import { getTranslations } from "next-intl/server";
import { Container } from "@/shared/ui/container";
import { Button } from "@/shared/ui/button";

export async function HomePage() {
  const t = await getTranslations("HomePage");

  return (
    <main className="flex-1 py-16">
      <Container>
        <h1 className="text-3xl font-bold text-primary mb-4">{t("title")}</h1>
        <p className="text-gray mb-8">{t("subtitle")}</p>

        <div className="flex gap-4">
          <Button href="/" locale="en" variant="primary">
            English
          </Button>
          <Button href="/" locale="ru" variant="primary">
            Русский
          </Button>
        </div>
        <div className="my-4">
          <Button href="/ui-test" variant="secondary">
            Перейти на страницу тестов
          </Button>
        </div>
      </Container>
    </main>
  );
}