import assert from "node:assert/strict";
import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import edge from "selenium-webdriver/edge.js";

describe("Navigasi Professional dan Adventure", function () {
  let driver;
  const baseUrl = process.env.QA_BASE_URL || "http://127.0.0.1:5173/Portofolio-Abdul-Wafa/";

  beforeEach(async function () {
    const browser = process.env.SELENIUM_BROWSER || "chrome";
    if (!["chrome", "MicrosoftEdge"].includes(browser)) throw new Error("SELENIUM_BROWSER harus chrome atau MicrosoftEdge");
    const builder = new Builder().forBrowser(browser);
    if (browser === "chrome") builder.setChromeOptions(new chrome.Options().addArguments("--headless=new"));
    else builder.setEdgeOptions(new edge.Options().addArguments("--headless=new"));
    driver = await builder.build();
  });

  afterEach(async function () {
    if (driver) await driver.quit();
    driver = undefined;
  });

  async function waitForPage(route) {
    await driver.wait(until.urlMatches(new RegExp(`#/${route}$`)), 15_000);
    const page = await driver.wait(until.elementLocated(By.css(`.${route}-page`)), 15_000);
    await driver.wait(until.elementIsVisible(page), 15_000);
  }

  async function clickSwitch(label, mobile = false) {
    const scope = mobile ? "//header//aside" : "//header";
    const buttons = await driver.findElements(By.xpath(`${scope}//button[normalize-space(.)='${label}']`));
    for (const button of buttons) {
      if (await button.isDisplayed()) {
        await button.click();
        return;
      }
    }
    throw new Error(`Tombol ${label} tidak terlihat`);
  }

  async function openMenu() {
    const button = await driver.wait(until.elementLocated(By.css('button[aria-label="Buka menu navigasi"]')), 15_000);
    await driver.wait(until.elementIsVisible(button), 15_000);
    await button.click();
    const menu = await driver.wait(until.elementLocated(By.css("header aside")), 15_000);
    await driver.wait(until.elementIsVisible(menu), 15_000);
  }

  async function assertMenuClosed() {
    await driver.wait(async () => (await driver.findElements(By.css("header aside"))).length === 0, 15_000);
  }

  it("TC-002: berpindah halaman pada desktop", async function () {
    await driver.manage().window().setRect({ width: 1440, height: 900 });
    await driver.get(baseUrl);
    await waitForPage("professional");
    await clickSwitch("Adventure");
    await waitForPage("adventure");
    await clickSwitch("Professional");
    await waitForPage("professional");
  });

  it("TC-003: menu mobile tertutup setelah berpindah halaman", async function () {
    await driver.manage().window().setRect({ width: 390, height: 844 });
    await driver.get(baseUrl);
    await waitForPage("professional");
    assert.ok(await driver.executeScript("return window.innerWidth") < 1024, "viewport harus berada pada breakpoint mobile");

    await openMenu();
    await clickSwitch("Adventure", true);
    await waitForPage("adventure");
    await assertMenuClosed();

    await openMenu();
    await clickSwitch("Professional", true);
    await waitForPage("professional");
    await assertMenuClosed();
  });
});
