
import type { Page } from "playwright";

export type ResponsiveViewport = {
  name: string;
  width: number;
  height: number;
};

export type ResponsiveResult = {
  viewport: ResponsiveViewport;
  documentWidth: number;
  documentHeight: number;
  horizontalOverflow: boolean;
  overflowingElements: {
    tag: string;
    selector: string;
    width: number;
    right: number;
  }[];
  score: number;
  status: "passed" | "warning" | "failed";
};

const VIEWPORTS: ResponsiveViewport[] = [
  {
    name: "Mobile",
    width: 375,
    height: 812,
  },
  {
    name: "Tablet",
    width: 768,
    height: 1024,
  },
  {
    name: "Laptop",
    width: 1366,
    height: 768,
  },
  {
    name: "Desktop",
    width: 1920,
    height: 1080,
  },
];

export async function responsiveAudit(
  page: Page
): Promise<ResponsiveResult[]> {
  const results: ResponsiveResult[] = [];

  const originalViewport = page.viewportSize();

  try {
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      await page.waitForTimeout(200);

      const layout = await page.evaluate(() => {
        const documentWidth =
          document.documentElement.scrollWidth;

        const documentHeight =
          document.documentElement.scrollHeight;

        const viewportWidth = window.innerWidth;

        const horizontalOverflow =
          documentWidth > viewportWidth + 1;

        const overflowingElements = Array.from(
          document.querySelectorAll("*")
        )
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            const style = window.getComputedStyle(element);

            return (
              element !== document.documentElement &&
              element !== document.body &&
              style.display !== "none" &&
              style.visibility !== "hidden" &&
              (rect.right > viewportWidth + 1 ||
                rect.left < -1)
            );
          })
          .slice(0, 10)
          .map((element) => {
            const rect = element.getBoundingClientRect();

            const id = element.id
              ? `#${element.id}`
              : "";

            const className =
              typeof element.className === "string"
                ? element.className
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((name) => `.${name}`)
                    .join("")
                : "";

            return {
              tag: element.tagName.toLowerCase(),
              selector:
                element.tagName.toLowerCase() +
                id +
                className,
              width: Math.round(rect.width),
              right: Math.round(rect.right),
            };
          });

        return {
          documentWidth,
          documentHeight,
          horizontalOverflow,
          overflowingElements,
        };
      });

      const score = layout.horizontalOverflow ? 50 : 100;

      results.push({
        viewport,
        ...layout,
        score,
        status: layout.horizontalOverflow
          ? "failed"
          : "passed",
      });
    }
  } finally {
    if (originalViewport) {
      await page.setViewportSize(originalViewport);
    }
  }

  return results;
}
