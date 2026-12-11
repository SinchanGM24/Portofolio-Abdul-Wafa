import assert from "node:assert/strict";
import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import edge from "selenium-webdriver/edge.js";

describe("Konten dan galeri", function () {
  let driver;
  const baseUrl = process.env.QA_BASE_URL || "http://127.0.0.1:5173/Portofolio-Abdul-Wafa/";
  const photoSelector = "#galeri .gallery-tile";

  beforeEach(async function () {
    const browser = process.env.SELENIUM_BROWSER || "chrome";
    if (!["chrome", "MicrosoftEdge"].includes(browser)) throw new Error("SELENIUM_BROWSER harus chrome atau MicrosoftEdge");
    const builder = new Builder().forBrowser(browser);
    if (browser === "chrome") builder.setChromeOptions(new chrome.Options().addArguments("--headless=new"));
    else builder.setEdgeOptions(new edge.Options().addArguments("--headless=new"));
    driver = await builder.build();
    await driver.manage().window().setRect({ width: 1440, height: 900 });
  });

  afterEach(async function () {
    if (driver) await driver.quit();
    driver = undefined;
  });

  async function visible(selector) {
    const element = await driver.wait(until.elementLocated(By.css(selector)), 15_000);
    await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", element);
    await driver.wait(until.elementIsVisible(element), 15_000);
    return element;
  }

  async function photoAlts() {
    return Promise.all((await driver.findElements(By.css(`${photoSelector} img`))).map(image => image.getAttribute("alt")));
  }

  async function category(label) {
    const button = await driver.findElement(By.xpath(`//section[@id='galeri']//button[normalize-space(.)='${label}']`));
    await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", button);
    await button.click();
    await driver.wait(async () => (await button.getAttribute("aria-pressed")) === "true", 15_000);
  }

  it("TC-004: konten muncul ketika bagian halaman digulir", async function () {
    await driver.get(`${baseUrl}#/professional`);
    await visible("#project h2");
    await visible("#pengalaman h2");
    await driver.get(`${baseUrl}#/adventure`);
    await visible("#cerita h2");
    await visible("#galeri h2");
  });

  it("TC-006: filter galeri dan kembalikan semua foto", async function () {
    await driver.get(`${baseUrl}#/adventure`);
    await visible(photoSelector);
    const originalAlts = await photoAlts();
    assert.ok(originalAlts.length > 1, "galeri perlu lebih dari satu foto untuk memeriksa filter");
    await category("Bukit");
    await driver.wait(async () => (await driver.findElements(By.css(photoSelector))).length === 1, 15_000);
    await visible(photoSelector);
    assert.deepEqual(await photoAlts(), ["Pemandangan perbukitan dan laut Lombok saat matahari terbenam"]);
    await category("Semua");
    await driver.wait(async () => (await driver.findElements(By.css(photoSelector))).length === originalAlts.length, 15_000);
    for (const photo of await driver.findElements(By.css(photoSelector))) {
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", photo);
      await driver.wait(until.elementIsVisible(photo), 15_000);
    }
    await category("Random");
    await driver.wait(async () => (await driver.findElements(By.css(photoSelector))).length === 2, 15_000);
    for (const photo of await driver.findElements(By.css(photoSelector))) {
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", photo);
      await driver.wait(until.elementIsVisible(photo), 15_000);
    }
    await category("Semua");
    await driver.wait(async () => (await driver.findElements(By.css(photoSelector))).length === originalAlts.length, 15_000);
    for (const photo of await driver.findElements(By.css(photoSelector))) {
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", photo);
      await driver.wait(until.elementIsVisible(photo), 15_000);
    }
    assert.deepEqual(await photoAlts(), originalAlts);
  });

  it("TC-007: buka dan tutup foto galeri", async function () {
    await driver.get(`${baseUrl}#/adventure`);
    const photo = await visible(photoSelector);
    const alt = await photo.findElement(By.css("img")).getAttribute("alt");
    await photo.click();
    const dialog = await visible('.gallery-lightbox[role="dialog"]');
    assert.equal(await dialog.findElement(By.css("img")).getAttribute("alt"), alt);
    await dialog.findElement(By.css('button[aria-label="Tutup"]')).click();
    await driver.wait(async () => (await driver.findElements(By.css('.gallery-lightbox[role="dialog"]'))).length === 0, 15_000);
  });
});
