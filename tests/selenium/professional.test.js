import assert from "node:assert/strict";
import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import edge from "selenium-webdriver/edge.js";

describe("TC-001: halaman Professional dan profil tampil", function () {
  let driver;

  after(async function () {
    if (driver) await driver.quit();
  });

  it("menampilkan profil pada halaman Professional", async function () {
    const browser = process.env.SELENIUM_BROWSER || "chrome";
    if (!["chrome", "MicrosoftEdge"].includes(browser)) {
      throw new Error("SELENIUM_BROWSER harus chrome atau MicrosoftEdge");
    }

    const builder = new Builder().forBrowser(browser);
    if (browser === "chrome") builder.setChromeOptions(new chrome.Options().addArguments("--headless=new"));
    else builder.setEdgeOptions(new edge.Options().addArguments("--headless=new"));
    driver = await builder.build();

    const baseUrl = process.env.QA_BASE_URL || "http://127.0.0.1:5173/Portofolio-Abdul-Wafa/";
    await driver.get(baseUrl);
    const heading = await driver.wait(until.elementLocated(By.css("main h1")), 15_000);
    await driver.wait(until.elementIsVisible(heading), 15_000);
    assert.match(await heading.getText(), /Abdul\s+Wafa/);
    assert.equal(await driver.findElement(By.css(".professional-page")).isDisplayed(), true);
    await driver.wait(until.urlMatches(/#\/professional$/), 15_000);
  });
});
