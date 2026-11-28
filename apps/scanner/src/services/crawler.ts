
import { chromium } from "playwright";
import { seoAudit } from "./seo-audit.js";

const MAX_PAGES = 10;
const PAGE_TIMEOUT = 20000;

type CrawledLink = {
  text: string;
  href: string;
};

type CrawledPage = {
  url: string;
  status: number | null;
  title: string;
  seoScore: number | null;
  seoIssues: number;
  internalLinksFound: number;
  error: string | null;
};

type BrokenPage = {
  url: string;
  status: number | null;
  error: string | null;
};

const isLocalhost = (url: string): boolean => {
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

const normalizeUrl = (url: string): string => {
  const parsedUrl = new URL(url);

  // Remove page fragments to avoid scanning the same page repeatedly.
  parsedUrl.hash = "";

  return parsedUrl.href;
};

export async function crawlWebsite(targetUrl: string) {
  if (!isLocalhost(targetUrl)) {
    throw new Error("Only localhost websites are allowed.");
  }

  const startUrl = normalizeUrl(targetUrl);
  const baseUrl = new URL(startUrl);

  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const context = await browser.newContext();

    // Prevent the crawler from accessing external websites.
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

    const queue: string[] = [startUrl];
    const visited = new Set<string>();
    const discoveredLinks = new Set<string>();

    const pages: CrawledPage[] = [];

    while (
      queue.length > 0 &&
      visited.size < MAX_PAGES
    ) {
      const currentUrl = queue.shift();

      if (!currentUrl || visited.has(currentUrl)) {
        continue;
      }

      visited.add(currentUrl);

      try {
        const response = await page.goto(currentUrl, {
          waitUntil: "domcontentloaded",
          timeout: PAGE_TIMEOUT,
        });

        const status = response?.status() ?? null;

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

          const links: CrawledLink[] = Array.from(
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
            description:
              description?.getAttribute("content") || "",
            headings,
            links,
            images,
            canonicalUrl:
              (canonical as HTMLLinkElement | null)?.href || null,
          };
        });

        // Run the existing SEO audit on this page.
        const seo = seoAudit(pageData);

        // Discover links belonging to the same website origin.
        for (const link of pageData.links) {
          try {
            const parsedLink = new URL(link.href);

            if (
              parsedLink.origin !== baseUrl.origin ||
              !["http:", "https:"].includes(parsedLink.protocol)
            ) {
              continue;
            }

            const normalizedLink = normalizeUrl(parsedLink.href);

            discoveredLinks.add(normalizedLink);

            if (
              !visited.has(normalizedLink) &&
              !queue.includes(normalizedLink) &&
              visited.size + queue.length < MAX_PAGES
            ) {
              queue.push(normalizedLink);
            }
          } catch {
            // Ignore invalid URLs.
          }
        }

        pages.push({
          url: currentUrl,
          status,
          title: pageData.title,
          seoScore: seo.score,
          seoIssues: seo.issues.length,
          internalLinksFound: pageData.links.filter((link) => {
            try {
              return new URL(link.href).origin === baseUrl.origin;
            } catch {
              return false;
            }
          }).length,
          error: null,
        });
      } catch (error) {
        pages.push({
          url: currentUrl,
          status: null,
          title: "",
          seoScore: null,
          seoIssues: 0,
          internalLinksFound: 0,
          error:
            error instanceof Error
              ? error.message
              : "Unknown crawling error",
        });
      }
    }

    // Pages returning HTTP errors or failing to load.
    const brokenPages: BrokenPage[] = pages
      .filter(
        (page) =>
          page.error !== null ||
          (page.status !== null && page.status >= 400)
      )
      .map((page) => ({
        url: page.url,
        status: page.status,
        error: page.error,
      }));

    const averageSeoScore =
      pages.filter((page) => page.seoScore !== null).length > 0
        ? Math.round(
            pages.reduce(
              (total, page) => total + (page.seoScore ?? 0),
              0
            ) /
              pages.filter((page) => page.seoScore !== null).length
          )
        : null;

    return {
      success: true,
      startUrl,
      pagesScanned: pages.length,
      maxPages: MAX_PAGES,
      totalInternalLinksDiscovered: discoveredLinks.size,
      averageSeoScore,
      brokenPages,
      brokenPagesCount: brokenPages.length,
      pages,
      completedAt: new Date().toISOString(),
    };
  } finally {
    await browser.close();
  }
}
