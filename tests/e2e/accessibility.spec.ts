import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/tutoriels",
  "/tutoriels/lancer-compte-google-ads",
  "/recherche",
  "/collections",
  "/glossaire",
  "/assistant",
  "/mon-espace",
];

test.describe("Accessibilité (axe)", () => {
  for (const path of PAGES) {
    test(`${path} ne contient aucune violation axe critique/sérieuse`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .exclude("iframe")
        .analyze();

      const blocking = results.violations.filter(
        (violation) => violation.impact === "critical" || violation.impact === "serious",
      );

      expect(
        blocking,
        blocking.map((v) => `${v.id}: ${v.help} (${v.nodes.length} nœud(s))`).join("\n"),
      ).toEqual([]);
    });
  }
});

test.describe("Responsive — aucun débordement horizontal", () => {
  const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440];

  for (const path of ["/", "/tutoriels/lancer-compte-google-ads", "/recherche"]) {
    test(`${path} reste sans débordement horizontal sur toutes les largeurs prioritaires`, async ({
      page,
    }) => {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        );
        expect(hasOverflow, `débordement horizontal sur ${path} à ${width}px`).toBe(false);
      }
    });
  }
});
