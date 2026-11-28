
import { chromium } from "playwright";
import { seoAudit } from "./seo-audit.js";
import { accessibilityAudit } from "./accessibility-audit.js";
import { performanceAudit } from "./performance-audit.js";
import { responsiveAudit } from "./responsive-audit.js";

const isLocalhost = (url: string) => {
  try {
    const parsedUrl = new URL(url);

    return (
      ["http:", "https:"].includes(parsedUrl.protocol) &&
      ["localhost", "127.0.0.1", "[::1]"].includes(
        parsedUrl.hostname
      ) &&
      !parsedUrl.username &&
      !parsedUrl.password
    );
  } catch {
    return false;
  }
};

export async function basicScan(targetUrl: string) {
  if (!isLocalhost(targetUrl)) {
    throw new Error("Only localhost websites are allowed.");
  }

  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const context = await browser.newContext();

    // Allow only localhost network requests in Playwright.
    await context.route("**/*", async (route) => {
      const requestUrl = route.request().url();

      if (
        requestUrl.startsWith("data:") ||
        requestUrl.startsWith("blob:") ||
        requestUrl.startsWith("about:")
      ) {
        return route.continue();
      }

      if (isLocalhost(requestUrl)) {
        return route.continue();
      }

      return route.abort();
    });

    const page = await context.newPage();

    const consoleErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });

    page.on("requestfailed", (request) => {
      failedRequests.push(
        `${request.method()} ${request.url()}`
      );
    });

    const response = await page.goto(targetUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    // Collect website information.
    const pageData = await page.evaluate(() => {
      const description = document.querySelector(
        'meta[name="description"]'
      );

      const canonical = document.querySelector(
        'link[rel="canonical"]'
      );

      const headings = Array.from(
        document.querySelectorAll("h1, h2, h3")
      ).map((heading) => ({
        tag: heading.tagName.toLowerCase(),
        text: heading.textContent?.trim() || "",
      }));

      const links = Array.from(
        document.querySelectorAll("a[href]")
      ).map((link) => ({
        text: link.textContent?.trim() || "",
        href: (link as HTMLAnchorElement).href,
      }));

      const images = Array.from(
        document.querySelectorAll("img")
      ).map((image) => ({
        src: image.currentSrc || image.src,
        alt: image.getAttribute("alt"),
      }));

      return {
        title: document.title,
        description: description?.getAttribute("content") || "",
        headings,
        links,
        images,
        canonicalUrl:
          (canonical as HTMLLinkElement | null)?.href || null,
      };
    });

    // Run SEO audit.
    const seo = seoAudit(pageData);

    // Run accessibility audit.
    const accessibility = await accessibilityAudit(page);

    // Run Lighthouse performance audit.
    const performance = await performanceAudit(targetUrl);

    // Run responsive audit across four screen sizes.
    const responsive = await responsiveAudit(page);

    return {
      success: true,
      scannedUrl: targetUrl,
      finalUrl: page.url(),
      status: response?.status() ?? null,
      ...pageData,
      seo,
      accessibility,
      performance,
      responsive,
      consoleErrors,
      failedRequests,
      scannedAt: new Date().toISOString(),
    };
  } finally {
    await browser.close();
  }
}
