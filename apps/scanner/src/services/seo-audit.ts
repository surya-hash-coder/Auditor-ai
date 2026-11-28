
export type SeoIssue = {
  id: string;
  category: string;
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  recommendation: string;
};

export type SeoAuditResult = {
  score: number;
  totalChecks: number;
  passedChecks: number;
  issues: SeoIssue[];
};

type SeoPageData = {
  title: string;
  description: string;
  headings: {
    tag: string;
    text: string;
  }[];
  links: {
    text: string;
    href: string;
  }[];
  images: {
    src: string;
    alt: string | null;
  }[];
  canonicalUrl: string | null;
};

export function seoAudit(page: SeoPageData): SeoAuditResult {
  const issues: SeoIssue[] = [];

  const checks = [
    {
      id: "title",
      passed: page.title.trim().length > 0,
      title: "Page title",
      description: "The page does not have a title.",
      recommendation: "Add a descriptive title using the HTML title tag.",
      severity: "critical" as const,
    },
    {
      id: "title-length",
      passed:
        page.title.length >= 30 && page.title.length <= 60,
      title: "Title length",
      description: "The page title is outside the recommended 30–60 character range.",
      recommendation: "Write a clear, descriptive title around 30–60 characters.",
      severity: "warning" as const,
    },
    {
      id: "description",
      passed: page.description.trim().length > 0,
      title: "Meta description",
      description: "The page is missing a meta description.",
      recommendation: "Add a unique and meaningful meta description.",
      severity: "critical" as const,
    },
    {
      id: "description-length",
      passed:
        page.description.length >= 120 &&
        page.description.length <= 160,
      title: "Description length",
      description: "The meta description is outside the recommended 120–160 character range.",
      recommendation: "Aim for a concise description of approximately 120–160 characters.",
      severity: "warning" as const,
    },
    {
      id: "h1",
      passed:
        page.headings.filter((heading) => heading.tag === "h1").length === 1,
      title: "H1 heading",
      description: "The page should have exactly one H1 heading.",
      recommendation: "Use one clear H1 heading describing the main page topic.",
      severity: "warning" as const,
    },
    {
      id: "image-alt",
      passed: page.images.every(
        (image) => image.alt !== null && image.alt.trim().length > 0
      ),
      title: "Image alternative text",
      description: "One or more images are missing alternative text.",
      recommendation: "Add meaningful alt text to informative images. Use empty alt text for decorative images.",
      severity: "warning" as const,
    },
    {
      id: "link-text",
      passed: page.links.every(
        (link) => link.text.trim().length > 0
      ),
      title: "Link text",
      description: "One or more links have empty text.",
      recommendation: "Give links descriptive accessible text.",
      severity: "warning" as const,
    },
    {
      id: "canonical",
      passed: Boolean(page.canonicalUrl),
      title: "Canonical URL",
      description: "The page is missing a canonical URL.",
      recommendation: "Add a canonical link when the page has a preferred URL.",
      severity: "info" as const,
    },
  ];

  for (const check of checks) {
    if (!check.passed) {
      issues.push({
        id: check.id,
        category: "SEO",
        severity: check.severity,
        title: check.title,
        description: check.description,
        recommendation: check.recommendation,
      });
    }
  }

  const passedChecks = checks.length - issues.length;

  const score = Math.round(
    (passedChecks / checks.length) * 100
  );

  return {
    score,
    totalChecks: checks.length,
    passedChecks,
    issues,
  };
}
