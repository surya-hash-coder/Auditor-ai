
import { Router, Request, Response } from "express";
import { z } from "zod";
import { basicScan } from "../services/basic-scan.js";
import { crawlWebsite } from "../services/crawler.js";

const router = Router();

const scanSchema = z.object({
  url: z.string().url("Please enter a valid URL."),
  crawl: z.boolean().optional().default(false),
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const validation = scanSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid website URL.",
        errors: validation.error.issues,
      });
    }

    const { url, crawl } = validation.data;

    // Run the existing website audit.
    const result = await basicScan(url);

    // Run advanced crawling only when requested.
    if (crawl) {
      const crawlResult = await crawlWebsite(url);

      return res.status(200).json({
        ...result,
        crawl: crawlResult,
      });
    }

    return res.status(200).json(result);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "An unexpected scanning error occurred.";

    return res.status(500).json({
      success: false,
      message,
    });
  }
});

export default router;
