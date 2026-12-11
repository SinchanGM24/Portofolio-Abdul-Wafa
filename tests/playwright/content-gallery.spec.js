import { test, expect } from "@playwright/test";

test("TC-004: konten muncul ketika bagian halaman digulir", async ({ page }) => {
  await page.goto("./#/professional");
  for (const section of ["project", "pengalaman"]) {
    const heading = page.locator(`#${section} h2`);
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    await expect(heading.locator("xpath=ancestor::*[contains(concat(' ', normalize-space(@class), ' '), ' reveal ')][1]")).toHaveCSS("opacity", "1");
  }
  await page.goto("./#/adventure");
  for (const section of ["cerita", "galeri"]) {
    const content = page.locator(section === "cerita" ? "#cerita h2" : "#galeri h2");
    await content.scrollIntoViewIfNeeded();
    await expect(content).toBeVisible();
    await expect(content.locator("xpath=ancestor::*[contains(concat(' ', normalize-space(@class), ' '), ' reveal ')][1]")).toHaveCSS("opacity", "1");
  }
});

test("TC-006: filter galeri dan kembalikan semua foto", async ({ page }) => {
  await page.goto("./#/adventure");
  const gallery = page.locator("#galeri");
  const photos = gallery.locator(".gallery-tile");
  await gallery.scrollIntoViewIfNeeded();
  await expect(photos.first()).toBeVisible();
  const originalAlts = await photos.locator("img").evaluateAll(images => images.map(image => image.alt));
  expect(originalAlts.length).toBeGreaterThan(1);

  await gallery.getByRole("button", { name: "Bukit", exact: true }).click();
  await expect(gallery.getByRole("button", { name: "Bukit", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(photos).toHaveCount(1);
  await expect(photos.first()).toBeVisible();
  await expect(photos.first().locator("img")).toHaveAttribute("alt", "Pemandangan perbukitan dan laut Lombok saat matahari terbenam");

  await gallery.getByRole("button", { name: "Semua", exact: true }).click();
  await expect(photos).toHaveCount(originalAlts.length);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveCSS("opacity", "1");
  }
  await gallery.getByRole("button", { name: "Random", exact: true }).click();
  await expect(gallery.getByRole("button", { name: "Random", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(photos).toHaveCount(2);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveCSS("opacity", "1");
  }

  await gallery.getByRole("button", { name: "Semua", exact: true }).click();
  await expect(gallery.getByRole("button", { name: "Semua", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(photos).toHaveCount(originalAlts.length);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveCSS("opacity", "1");
  }
  expect(await photos.locator("img").evaluateAll(images => images.map(image => image.alt))).toEqual(originalAlts);
});

test("foto galeri tetap terlihat tanpa IntersectionObserver", async ({ page }) => {
  await page.addInitScript(() => { delete window.IntersectionObserver; });
  await page.goto("./#/adventure");
  const gallery = page.locator("#galeri");
  await gallery.getByRole("button", { name: "Bukit", exact: true }).click();
  await gallery.getByRole("button", { name: "Semua", exact: true }).click();
  const photos = gallery.locator(".gallery-tile");
  await expect(photos).toHaveCount(4);
  for (const photo of await photos.all()) await expect(photo).toHaveCSS("opacity", "1");
});

test("TC-007: buka dan tutup foto galeri", async ({ page }) => {
  await page.goto("./#/adventure");
  const photo = page.locator("#galeri .gallery-tile").first();
  await photo.scrollIntoViewIfNeeded();
  await expect(photo).toBeVisible();
  const alt = await photo.locator("img").getAttribute("alt");
  await photo.click();
  const dialog = page.getByRole("dialog", { name: /Foto \d+ dari \d+/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img")).toHaveAttribute("alt", alt);
  await dialog.getByRole("button", { name: "Tutup", exact: true }).click();
  await expect(dialog).toHaveCount(0);
});
