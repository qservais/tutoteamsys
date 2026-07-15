import { expect, test } from "@playwright/test";

test.describe("Accueil", () => {
  test("charge et affiche la bibliothèque", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Savoir quoi faire");
    await expect(
      page.getByRole("link", { name: /Lancer un compte Google Ads/ }).first(),
    ).toBeVisible();
  });

  test("la recherche globale redirige vers /recherche avec le paramètre q", async ({ page }) => {
    await page.goto("/");
    const search = page.getByRole("searchbox", { name: /Recherche globale/i });
    await search.fill("consentement");
    await expect(page).toHaveURL(/\/recherche\?q=consentement/, { timeout: 5000 });
    await expect(page.getByText(/résultat/)).toBeVisible();
  });

  test("filtrer par plateforme depuis l'accueil ouvre la page plateforme", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Meta Ads \d/ }).click();
    await expect(page).toHaveURL(/\/plateformes\/meta-ads/);
    await expect(page.getByRole("heading", { level: 1, name: "Meta Ads" })).toBeVisible();
  });

  test("aucun débordement horizontal aux largeurs prioritaires", async ({ page }) => {
    for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      );
      expect(hasOverflow, `débordement horizontal à ${width}px`).toBe(false);
    }
  });

  test("ouvrir le menu mobile et naviguer", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    await page.getByRole("link", { name: "Glossaire" }).click();
    await expect(page).toHaveURL(/\/glossaire/);
  });
});
