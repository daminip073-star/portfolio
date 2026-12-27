// script.js ki list padhkar har site ka FULL PAGE screenshot leta hai
const { chromium } = require("playwright");
const fs = require("fs");
const SITES = JSON.parse(fs.readFileSync("index.html", "utf8").match(/\/\*LIST\*\/([\s\S]*?)\/\*END\*\//)[1]);

(async () => {
  fs.mkdirSync("images/projects", { recursive: true });
  const browser = await chromium.launch();
  for (const [host] of SITES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    try {
      await page.goto("https://" + host, { waitUntil: "load", timeout: 60000 });
      for (let i = 0; i < 30; i++) { await page.mouse.wheel(0, 700); await page.waitForTimeout(250); }
      await page.keyboard.press("Escape");
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `images/projects/${host}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
      console.log("OK", host);
    } catch (e) { console.log("FAIL", host, e.message.split("\n")[0]); }
    await page.close();
  }
  await browser.close();
})();