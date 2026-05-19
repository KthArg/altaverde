import puppeteer from "puppeteer";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = "C:\\Users\\Kenneth\\Documents\\dev\\landing pages\\altaverde\\screenshots";

async function main() {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 1 });
  await page.goto("http://localhost:3001", { waitUntil: "networkidle2", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 3500));
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });

  const servicesY = await page.evaluate(() => {
    const el = document.querySelector("#services");
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : 0;
  });

  await page.evaluate((y) => window.scrollTo(0, Math.max(0, y - 64)), servicesY);
  await new Promise((r) => setTimeout(r, 700));
  await page.screenshot({ path: `${OUT}\\mobile-services-v2.png` });
  console.log("Done");
  await browser.close();
}
main().catch(console.error);
