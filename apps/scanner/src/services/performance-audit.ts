
import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { chromium } from "playwright";

function isLocalhost(url: string): boolean {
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
}

export async function performanceAudit(targetUrl: string) {
  if (!isLocalhost(targetUrl)) {
    throw new Error(
      "Performance audits are allowed only for localhost websites."
    );
  }

const chrome = await launch({
        chromePath: chromium.executablePath(),
    chromeFlags: [
      "--headless",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1, EXCLUDE ::1",
    ],
  });

  try {
    const result = await lighthouse(targetUrl, {
      port: chrome.port,
      output: "json",
      logLevel: "error",
      onlyCategories: ["performance"],
      maxWaitForLoad: 45000,
      maxWaitForFcp: 30000,
    });

    if (!result) {
      throw new Error("Lighthouse could not generate a report.");
    }

    const audits = result.lhr.audits;

    const metricIds = [
      "first-contentful-paint",
      "largest-contentful-paint",
      "speed-index",
      "total-blocking-time",
      "cumulative-layout-shift",
    ];

    const metrics = metricIds.map((id) => {
      const audit = audits[id];

      return {
        id,
        title: audit?.title ?? id,
        value: audit?.displayValue ?? "Not available",
        numericValue: audit?.numericValue ?? null,
        score: audit?.score ?? null,
        description: audit?.description ?? "",
      };
    });

    const performanceScore =
      result.lhr.categories.performance.score;

    return {
      score:
        performanceScore === null
          ? null
          : Math.round(performanceScore * 100),
      metrics,
      finalUrl: result.lhr.finalDisplayedUrl,
      fetchTime: result.lhr.fetchTime,
    };
  } finally {
    await chrome.kill();
  }
}
