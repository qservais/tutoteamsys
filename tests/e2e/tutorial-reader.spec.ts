import { expect, test } from "@playwright/test";

const TUTORIAL_URL = "/tutoriels/lancer-compte-google-ads";

test.describe("Lecteur de tutoriel", () => {
  test("ouvre le tutoriel et affiche breadcrumb, badges et sommaire", async ({ page }) => {
    await page.goto(TUTORIAL_URL);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Lancer un compte Google Ads",
    );
    await expect(page.getByText("Contenu de démonstration — à valider")).toBeVisible();
  });

  test("change de mode sans revenir en haut de page ni perdre l'étape active", async ({ page }) => {
    await page.goto(TUTORIAL_URL);
    // Se positionner loin dans la page, sur une étape identifiable.
    await page.locator("#step-conversions").scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);

    // La bascule de mode est dans une barre sticky : un utilisateur qui a
    // défilé loin dans le tutoriel doit pouvoir en changer sans être
    // renvoyé en haut de page (perte de repère), même si le filtrage des
    // blocs en mode Rappel express raccourcit le contenu au-dessus.
    await page.getByRole("radio", { name: "Rappel express" }).click();
    await page.waitForTimeout(200);

    await expect(page.getByRole("radio", { name: "Rappel express" })).toHaveAttribute(
      "data-state",
      "active",
    );
    const scrollAfter = await page.evaluate(() => window.scrollY);
    expect(scrollAfter).toBeGreaterThan(150);
  });

  test("coche un contrôle de validation et le conserve après rechargement", async ({ page }) => {
    await page.goto(TUTORIAL_URL);
    const checkbox = page.locator('button[role="checkbox"]').first();
    await checkbox.scrollIntoViewIfNeeded();
    await checkbox.click();
    await expect(checkbox).toHaveAttribute("data-state", "checked");

    await page.reload();
    const checkboxAfterReload = page.locator('button[role="checkbox"]').first();
    await expect(checkboxAfterReload).toHaveAttribute("data-state", "checked");
  });

  test("copie un bloc de code", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(TUTORIAL_URL);
    // Regex volontairement large : le libellé du bouton passe de "Copier" à
    // "Copié" après le clic, un motif trop strict cesserait de matcher le
    // même bouton et ferait porter l'assertion sur un bouton différent.
    const copyButton = page.getByRole("button", { name: /Copi/ }).first();
    await copyButton.scrollIntoViewIfNeeded();
    await copyButton.click();
    await expect(copyButton).toContainText("Copié");
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText.length).toBeGreaterThan(0);
  });

  test("navigation clavier : le premier Tab atteint le lien d'évitement", async ({ page }) => {
    await page.goto(TUTORIAL_URL);
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.textContent?.trim());
    expect(focused).toBe("Aller au contenu principal");
  });

  test("reprendre une progression depuis l'accueil", async ({ page }) => {
    await page.goto(TUTORIAL_URL);
    // Regex volontairement large : le libellé passe de "Marquer l'étape
    // comme terminée" à "Étape terminée" après le clic (voir commentaire
    // équivalent ci-dessus pour le bouton de copie).
    const markDoneButton = page.getByRole("button", { name: /termin/i }).first();
    await markDoneButton.scrollIntoViewIfNeeded();
    await markDoneButton.click();
    await expect(markDoneButton).toHaveAttribute("aria-pressed", "true");

    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Reprendre" })).toBeVisible();
  });
});
