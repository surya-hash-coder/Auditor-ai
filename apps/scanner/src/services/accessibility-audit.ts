
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "playwright";

export type AccessibilityIssue = {
  id: string;
  impact: "critical" | "serious" | "moderate" | "minor" | null;
  description: string;
  help: string;
  helpUrl: string;
  wcagTags: string[];
  affectedElements: {
    html: string;
    target: string[];
    failureSummary: string | null;
  }[];
};

export type AccessibilityAuditResult = {
  score: number;
  totalViolations: number;
  totalPasses: number;
  totalIncomplete: number;
  issues: AccessibilityIssue[];
};

export async function accessibilityAudit(
  page: Page
): Promise<AccessibilityAuditResult> {
  const results = await new AxeBuilder({ page }).analyze();

  const issues: AccessibilityIssue[] = results.violations.map(
    (violation) => ({
      id: violation.id,

      impact: violation.impact ?? null,

      description: violation.description,
      help: violation.help,
      helpUrl: violation.helpUrl,

      wcagTags: violation.tags.filter((tag) =>
        tag.startsWith("wcag")
      ),

      affectedElements: violation.nodes.map((node) => ({
        html: node.html,
        target: node.target.map(String),
        failureSummary: node.failureSummary ?? null,
      })),
    })
  );

  const totalViolations = results.violations.length;
  const totalPasses = results.passes.length;
  const totalIncomplete = results.incomplete.length;

  const totalRules = totalViolations + totalPasses;

  const score =
    totalRules === 0
      ? 100
      : Math.round((totalPasses / totalRules) * 100);

  return {
    score,
    totalViolations,
    totalPasses,
    totalIncomplete,
    issues,
  };
}
