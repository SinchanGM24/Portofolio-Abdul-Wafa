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
      expect(pdf).toContain("https://github.com/SinchanGM24");
      expect(pdf).toContain("https://sinchangm24.github.io/Portofolio-Abdul-Wafa/");
      expect(pdf).toContain("https://www.linkedin.com/in/abdul-wafa-7aa284327/");
      expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(2);
    }
    await expect(dialog).not.toBeVisible();
  });
}

test("CV lengkap memuat seluruh bagian dalam dua halaman", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Unduh CV" }).first().click();
  const download = page.waitForEvent("download");
  await page.getByRole("dialog").getByRole("button", { name: "Unduh lengkap" }).click();
  const pdf = (await readFile(await (await download).path())).toString("latin1");
  expect(pdf).toContain("BAHASA");
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(2);
});
