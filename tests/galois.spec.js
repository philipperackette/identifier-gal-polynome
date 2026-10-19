/* global discCubic, discQuartic, resolvantCubic */
import { test, expect } from "@playwright/test";
import { adresse, surveiller } from "./outils.js";

// Groupes de Galois connus (Conrad, « Galois groups of cubics and quartics »).
const EXEMPLES = [
  ["1 0 1", "C₂"],
  ["1 0 0 -2", "S₃"],
  ["1 0 -3 -1", "A₃"],
  ["1 -1 -2 1", "A₃"],          // X³ − X² − 2X + 1 (cos 2π/7)
  ["1 0 0 0 -2", "D₄"],
  ["1 0 -2 0 -1", "D₄"],
  ["1 0 0 3 3", "D₄"],
  ["1 1 1 1 1", "C₄"],
  ["1 0 4 0 2", "C₄"],
  ["1 0 0 5 5", "C₄"],
  ["1 0 0 0 1", "V₄"],
  ["1 0 -10 0 1", "V₄"],
  ["1 0 0 8 12", "A₄"],
  ["1 0 0 1 1", "S₄"],
  ["1 0 0 -6", "S₃"],
];

test.beforeEach(async ({ page }) => {
  await page.goto(adresse("index.html"));
});

test("discriminants et résolvante cubique", async ({ page }) => {
  const r = await page.evaluate(() => ({
    cubique: discCubic(1, 0, 0, -2),
    cubique2: discCubic(1, 0, -3, -1),
    quartique: discQuartic(1, 0, 0, 0, -2),
    s4: discQuartic(1, 0, 0, 1, 1),
    a4: discQuartic(1, 0, 0, 8, 12),
    resolvante: resolvantCubic(0, 0, 0, -2).map((x) => x + 0), // + 0 : −0 devient 0
  }));
  expect(r).toEqual({ cubique: -108, cubique2: 81, quartique: -2048, s4: 229, a4: 576 ** 2, resolvante: [1, 0, 8, 0] });
});

for (const [coefficients, groupe] of EXEMPLES) {
  test(`P = ${coefficients} → Gal(P) ≃ ${groupe}`, async ({ page }) => {
    const suivi = surveiller(page);
    await page.locator("#poly").fill(coefficients);
    await expect(page.locator("#conclusion b")).toHaveText(groupe.startsWith("A₃") ? "A₃ ≃ ℤ/3ℤ" : new RegExp(`^${groupe}`));
    suivi.verifier();
  });
}

test("polynôme réductible et exemples cliquables", async ({ page }) => {
  await page.locator("#poly").fill("1 -6 11 -6");
  await expect(page.locator("#conclusion")).toContainText("Polynôme réductible");
  await page.getByRole("button", { name: "Φ₅ → C₄" }).click();
  await expect(page.locator("#conclusion")).toContainText("C₄");
  await expect(page.locator("#flowchart .branch")).not.toHaveCount(0);
});
