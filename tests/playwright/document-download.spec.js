import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

for (const name of ["CV", "Portofolio"]) {
  test(`${name}: fokus profesi dapat dipilih saat mengunduh`, async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: `Unduh ${name}` }).first().click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "Sesuaikan isi" }).click();
    await expect(dialog.getByRole("radio", { name: "Semua peran" })).toBeChecked();
    await dialog.getByRole("radio", { name: "QA", exact: true }).check();
    await dialog.getByRole("button", { name: "Pilih semua", exact: true }).first().click();
    await expect(dialog.getByRole("radio", { name: "QA", exact: true })).toBeChecked();
    const download = page.waitForEvent("download");
    await dialog.getByRole("button", { name: `Unduh ${name}` }).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe(`Abdul-Wafa-${name === "CV" ? "CV" : "Portofolio"}.pdf`);
    if (name === "CV") {
      const pdf = (await readFile(await file.path())).toString("latin1");
      expect(pdf).toContain("Quality Assurance");
      expect(pdf).toContain("PROFIL");
      expect(pdf).toContain("PENGALAMAN");
      expect(pdf).toContain("/Subtype /Image");
    }
    await expect(dialog).not.toBeVisible();
  });
}
