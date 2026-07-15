import { expect, test } from "@playwright/test";

test.describe("Recherche et filtres", () => {
  test("les filtres sont reflétés dans l'URL et partageables", async ({ page }) => {
    await page.goto("/recherche");
    const filters = page.getByRole("complementary");
    await filters.getByRole("button", { name: "Google Ads", exact: true }).click();
    await expect(page).toHaveURL(/plateforme=google-ads/);
    await filters.getByRole("button", { name: "Débutant", exact: true }).click();
    await expect(page).toHaveURL(/niveau=beginner/);

    // Recharger la même URL doit reproduire le même état filtré (partage de lien).
    await page.reload();
    await expect(filters.getByRole("button", { name: "Google Ads", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(filters.getByRole("button", { name: "Débutant", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  test("un état vide propose une action utile", async ({ page }) => {
    await page.goto("/recherche?q=inexistant-xyz-terme");
    await expect(page.getByText("Aucun tutoriel ne correspond à cette recherche")).toBeVisible();
    await expect(page.getByRole("link", { name: "Voir tous les tutoriels" })).toBeVisible();
  });

  test("l'assistant IA mock répond avec une citation", async ({ page }) => {
    await page.goto("/assistant");
    await page.getByLabel("Votre question").fill("Comment relier Google Ads à GA4 ?");
    await page.getByRole("button", { name: "Envoyer" }).click();
    await expect(page.getByText("Sources Tutoteamsys")).toBeVisible();
    await expect(page.getByRole("link", { name: /Lancer un compte Google Ads/ })).toBeVisible();
  });

  test("l'assistant refuse explicitement sans source suffisante", async ({ page }) => {
    await page.goto("/assistant");
    await page.getByLabel("Votre question").fill("xyzzyplughqqqzzz");
    await page.getByRole("button", { name: "Envoyer" }).click();
    await expect(page.getByText(/n'ai pas trouvé de contenu suffisamment pertinent/)).toBeVisible();
  });
});
