
// "use client";

// import { useState } from "react";
// import {
//   Activity,
//   AlertCircle,
//   ArrowUpRight,
//   CheckCircle2,
//   Clock3,
//   Code2,
//   FileSearch,
//   Globe2,
//   Link2,
//   Loader2,
//   Search,
//   ShieldCheck,
//   XCircle,
//   Image as ImageIcon,
//   Accessibility,
//   ChevronDown,
//   ExternalLink,
//   Smartphone,
//   Tablet,
//   Monitor,
//   Laptop,
// } from "lucide-react";

// type Heading = {
//   tag: string;
//   text: string;
// };

// type ScannedLink = {
//   text: string;
//   href: string;
// };

// type SeoIssue = {
//   id: string;
//   category: string;
//   severity: "critical" | "warning" | "info";
//   title: string;
//   description: string;
//   recommendation: string;
// };

// type AccessibilityImpact =
//   | "critical"
//   | "serious"
//   | "moderate"
//   | "minor"
//   | null;

// type AccessibilityIssue = {
//   id: string;
//   impact: AccessibilityImpact;
//   description: string;
//   help: string;
//   helpUrl: string;
//   wcagTags: string[];
//   affectedElements: {
//     html: string;
//     target: string[];
//     failureSummary: string | null;
//   }[];
// };

// type PerformanceMetric = {
//   id: string;
//   title: string;
//   value: string;
//   numericValue: number | null;
//   score: number | null;
//   description: string;
// };

// type PerformanceResult = {
//   score: number | null;
//   metrics: PerformanceMetric[];
//   finalUrl: string;
//   fetchTime: string;
// };

// type ResponsiveViewport = {
//   name: string;
//   width: number;
//   height: number;
// };

// type ResponsiveResult = {
//   viewport: ResponsiveViewport;
//   documentWidth: number;
//   documentHeight: number;
//   horizontalOverflow: boolean;
//   overflowingElements: {
//     tag: string;
//     selector: string;
//     width: number;
//     right: number;
//   }[];
//   score: number;
//   status: "passed" | "warning" | "failed";
// };

// /* Website Crawler Types */
// type CrawledPage = {
//   url: string;
//   status: number | null;
//   title: string;
//   seoScore: number | null;
//   seoIssues: number;
//   internalLinksFound: number;
//   error: string | null;
// };

// type BrokenPage = {
//   url: string;
//   status: number | null;
//   error: string | null;
// };

// type CrawlResult = {
//   success: boolean;
//   startUrl: string;
//   pagesScanned: number;
//   maxPages: number;
//   totalInternalLinksDiscovered: number;
//   averageSeoScore: number | null;
//   brokenPages: BrokenPage[];
//   brokenPagesCount: number;
//   pages: CrawledPage[];
//   completedAt: string;
// };

// type ScanResult = {
//   success: boolean;
//   scannedUrl: string;
//   finalUrl: string;
//   status: number | null;
//   title: string;
//   description: string;
//   headings: Heading[];
//   links: ScannedLink[];
//   images: {
//     src: string;
//     alt: string | null;
//   }[];
//   canonicalUrl: string | null;

//   seo: {
//     score: number;
//     totalChecks: number;
//     passedChecks: number;
//     issues: SeoIssue[];
//   };

//   accessibility: {
//     score: number;
//     totalViolations: number;
//     totalPasses: number;
//     totalIncomplete: number;
//     issues: AccessibilityIssue[];
//   };

//   performance: PerformanceResult;

//   responsive: ResponsiveResult[];

//   crawl?: CrawlResult;

//   consoleErrors: string[];
//   failedRequests: string[];
//   scannedAt: string;
// };

// const SCANNER_API = "http://127.0.0.1:4000/api/scan";

// function isLocalhostUrl(value: string) {
//   try {
//     const parsed = new URL(value);

//     return (
//       ["http:", "https:"].includes(parsed.protocol) &&
//       ["localhost", "127.0.0.1", "[::1]"].includes(
//         parsed.hostname
//       ) &&
//       !parsed.username &&
//       !parsed.password
//     );
//   } catch {
//     return false;
//   }
// }

// export default function Home() {
//   const [url, setUrl] = useState("http://localhost:3000");
//   const [result, setResult] = useState<ScanResult | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   async function handleScan(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     setError("");
//     setResult(null);

//     const targetUrl = url.trim();

//     if (!isLocalhostUrl(targetUrl)) {
//       setError(
//         "Please enter a valid localhost URL, such as http://localhost:3000"
//       );
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(SCANNER_API, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           url: targetUrl,
//           crawl: true,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(
//           data.message || "Website scanning failed."
//         );
//       }

//       setResult(data as ScanResult);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to connect to the scanner."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   const issueCount =
//     (result?.consoleErrors.length ?? 0) +
//     (result?.failedRequests.length ?? 0);

//   return (
//     <main className="min-h-screen bg-[#080d19] text-slate-100">
//       <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">

//         {/* Header */}
//         <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
//               <ShieldCheck size={25} />
//             </div>

//             <div>
//               <h1 className="text-xl font-bold tracking-tight">
//                 Auditor<span className="text-blue-400">AI</span>
//               </h1>
//               <p className="text-xs text-slate-400">
//                 Local Website Audit Platform
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
//             <span className="h-2 w-2 rounded-full bg-emerald-400" />
//             Scanner connected
//           </div>
//         </header>

//         {/* Introduction */}
//         <section className="py-12">
//           <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-400">
//             <Activity size={16} />
//             WEBSITE ANALYSIS
//           </div>

//           <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
//             Find problems before{" "}
//             <span className="text-blue-400">your users do.</span>
//           </h2>

//           <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
//             Scan your local development websites for technical
//             issues, browser errors, SEO problems, accessibility
//             issues, responsive design problems and more.
//           </p>
//         </section>

//         {/* Scan Form */}
//         <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 shadow-xl sm:p-7">
//           <div className="mb-5 flex items-center gap-3">
//             <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400">
//               <Globe2 size={21} />
//             </div>

//             <div>
//               <h3 className="font-semibold">Start a website audit</h3>
//               <p className="text-xs text-slate-400">
//                 Enter your localhost development URL
//               </p>
//             </div>
//           </div>

//           <form onSubmit={handleScan}>
//             <label
//               htmlFor="website-url"
//               className="mb-2 block text-sm font-medium text-slate-300"
//             >
//               Website URL
//             </label>

//             <div className="flex flex-col gap-3 sm:flex-row">
//               <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#080d19] px-4 focus-within:border-blue-500">
//                 <Search size={19} className="shrink-0 text-slate-500" />

//                 <input
//                   id="website-url"
//                   type="url"
//                   value={url}
//                   onChange={(event) => setUrl(event.target.value)}
//                   placeholder="http://localhost:3000"
//                   className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
//                   required
//                 />
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 {loading ? (
//                   <>
//                     <Loader2 size={18} className="animate-spin" />
//                     Scanning...
//                   </>
//                 ) : (
//                   <>
//                     <Search size={18} />
//                     Scan Website
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>

//           {error && (
//             <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
//               <AlertCircle size={19} className="mt-0.5 shrink-0" />
//               <p>{error}</p>
//             </div>
//           )}

//           {loading && (
//             <div className="mt-5 flex items-center gap-3 rounded-xl bg-blue-500/10 p-4 text-sm text-blue-300">
//               <Loader2 size={19} className="animate-spin" />
//               Playwright, Lighthouse, responsive testing and website crawling are analyzing your website. This may take a little longer...
//             </div>
//           )}
//         </section>

//         {/* Results */}
//         {result && (
//           <section className="mt-10 space-y-6">
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <div>
//                 <div className="flex items-center gap-2 text-emerald-400">
//                   <CheckCircle2 size={19} />
//                   <span className="text-sm font-semibold">
//                     Scan completed
//                   </span>
//                 </div>

//                 <h3 className="mt-2 text-2xl font-bold">
//                   Audit results
//                 </h3>
//               </div>

//               <div className="flex items-center gap-2 text-xs text-slate-400">
//                 <Clock3 size={15} />
//                 {new Date(result.scannedAt).toLocaleString()}
//               </div>
//             </div>

//             {/* Summary Cards */}
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//               <SummaryCard
//                 label="HTTP Status"
//                 value={result.status ?? "N/A"}
//                 icon={<Globe2 size={20} />}
//                 color="blue"
//               />

//               <SummaryCard
//                 label="Links Found"
//                 value={result.links.length}
//                 icon={<Link2 size={20} />}
//                 color="purple"
//               />

//               <SummaryCard
//                 label="Console Errors"
//                 value={result.consoleErrors.length}
//                 icon={<Code2 size={20} />}
//                 color="red"
//               />

//               <SummaryCard
//                 label="Failed Requests"
//                 value={result.failedRequests.length}
//                 icon={<XCircle size={20} />}
//                 color="orange"
//               />
//             </div>

//             {/* SEO Audit Results */}
//             <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 sm:p-7">
//               <div className="flex flex-wrap items-center justify-between gap-4">
//                 <div>
//                   <div className="flex items-center gap-2 text-blue-400">
//                     <Search size={19} />
//                     <span className="text-sm font-semibold">
//                       SEO ANALYSIS
//                     </span>
//                   </div>

//                   <h4 className="mt-2 text-xl font-bold">
//                     SEO Audit Score
//                   </h4>

//                   <p className="mt-1 text-sm text-slate-400">
//                     Based on {result.seo.totalChecks} automated checks
//                   </p>
//                 </div>

//                 <div className="text-right">
//                   <p className="text-4xl font-bold text-blue-400">
//                     {result.seo.score}
//                     <span className="text-lg text-slate-400">/100</span>
//                   </p>

//                   <p className="text-xs text-slate-400">
//                     {result.seo.passedChecks} of {result.seo.totalChecks} passed
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
//                 <div
//                   className="h-full rounded-full bg-blue-500 transition-all"
//                   style={{
//                     width: `${Math.min(100, Math.max(0, result.seo.score))}%`,
//                   }}
//                 />
//               </div>

//               <div className="mt-7">
//                 <div className="mb-4 flex items-center justify-between gap-3">
//                   <h5 className="font-semibold">SEO Findings</h5>

//                   <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
//                     {result.seo.issues.length} findings
//                   </span>
//                 </div>

//                 {result.seo.issues.length === 0 ? (
//                   <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-400">
//                     <CheckCircle2 size={18} />
//                     All SEO checks passed!
//                   </div>
//                 ) : (
//                   <div className="space-y-3">
//                     {result.seo.issues.map((issue) => (
//                       <SeoIssueCard key={issue.id} issue={issue} />
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </section>

//             {/* Accessibility */}
//             <AccessibilitySection accessibility={result.accessibility} />

//             {/* Performance */}
//             <PerformanceSection performance={result.performance} />

//             {/* Responsive Testing */}
//             <ResponsiveSection responsive={result.responsive ?? []} />

//             {/* Website Crawling */}
//             {result.crawl && <CrawlSection crawl={result.crawl} />}

//             {/* Page Information and Headings */}
//             <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
//               <div className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
//                 <div className="mb-5 flex items-center gap-2">
//                   <FileSearch size={19} className="text-blue-400" />
//                   <h4 className="font-semibold">Page information</h4>
//                 </div>

//                 <div className="space-y-4">
//                   <InfoRow label="Page title" value={result.title || "Not found"} />
//                   <InfoRow label="Description" value={result.description || "Not found"} />
//                   <InfoRow label="Canonical URL" value={result.canonicalUrl || "Not found"} />
//                   <InfoRow label="Scanned URL" value={result.scannedUrl} />
//                   <InfoRow label="Final URL" value={result.finalUrl} />
//                 </div>
//               </div>

//               <div className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
//                 <div className="mb-5 flex items-center gap-2">
//                   <Activity size={19} className="text-purple-400" />
//                   <h4 className="font-semibold">Page headings</h4>
//                 </div>

//                 {result.headings.length === 0 ? (
//                   <p className="text-sm text-slate-500">No headings found.</p>
//                 ) : (
//                   <div className="max-h-64 space-y-3 overflow-y-auto">
//                     {result.headings.map((heading, index) => (
//                       <div
//                         key={`${heading.tag}-${index}`}
//                         className="flex items-start gap-3 rounded-lg bg-white/5 p-3"
//                       >
//                         <span className="rounded bg-blue-500/10 px-2 py-1 text-xs font-bold text-blue-400">
//                           {heading.tag.toUpperCase()}
//                         </span>

//                         <p className="break-words text-sm text-slate-300">
//                           {heading.text || "(Empty heading)"}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Images */}
//             <div className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
//               <div className="mb-5 flex items-center gap-2">
//                 <ImageIcon size={19} className="text-blue-400" />
//                 <h4 className="font-semibold">
//                   Collected images ({result.images.length})
//                 </h4>
//               </div>

//               {result.images.length === 0 ? (
//                 <p className="text-sm text-slate-500">No images found.</p>
//               ) : (
//                 <div className="space-y-2">
//                   {result.images.map((image, index) => (
//                     <div
//                       key={`${image.src}-${index}`}
//                       className="rounded-lg bg-white/5 p-3"
//                     >
//                       <p className="break-all text-xs text-slate-400">
//                         {image.src}
//                       </p>

//                       <p className="mt-2 text-sm text-slate-300">
//                         Alt text: {image.alt?.trim() || "Missing alt text"}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Browser Issues */}
//             <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
//               <IssuePanel
//                 title="Console errors"
//                 items={result.consoleErrors}
//                 emptyMessage="No console errors detected."
//               />

//               <IssuePanel
//                 title="Failed network requests"
//                 items={result.failedRequests}
//                 emptyMessage="No failed requests detected."
//               />
//             </div>

//             {/* Links */}
//             <div className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
//               <div className="mb-5 flex items-center gap-2">
//                 <Link2 size={19} className="text-blue-400" />
//                 <h4 className="font-semibold">
//                   Collected links ({result.links.length})
//                 </h4>
//               </div>

//               {result.links.length === 0 ? (
//                 <p className="text-sm text-slate-500">No links found.</p>
//               ) : (
//                 <div className="max-h-80 space-y-2 overflow-y-auto">
//                   {result.links.map((link, index) => (
//                     <div
//                       key={`${link.href}-${index}`}
//                       className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white/5 p-3"
//                     >
//                       <div className="min-w-0 flex-1">
//                         <p className="text-sm font-medium text-slate-200">
//                           {link.text || "Unnamed link"}
//                         </p>

//                         <p className="mt-1 break-all text-xs text-slate-500">
//                           {link.href}
//                         </p>
//                       </div>

//                       <ArrowUpRight size={17} className="shrink-0 text-slate-500" />
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Feature Information */}
//             <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
//               <p className="text-sm font-semibold text-blue-300">
//                 Advanced Website Crawling Enabled
//               </p>

//               <p className="mt-1 text-xs leading-5 text-slate-400">
//                 AuditorAI can discover internal pages and generate
//                 page-by-page SEO reports. AI-powered recommendations
//                 are planned for a future update.
//               </p>
//             </div>

//             <div className="flex items-center gap-2 text-xs text-slate-500">
//               <CheckCircle2 size={15} className="text-emerald-400" />

//               {issueCount === 0
//                 ? "No console errors or failed requests detected in this scan."
//                 : `${issueCount} browser/network issue(s) detected.`}
//             </div>
//           </section>
//         )}

//         {/* Initial State */}
//         {!result && !loading && (
//           <section className="mt-8 rounded-2xl border border-dashed border-white/10 py-12 text-center">
//             <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
//               <FileSearch size={27} />
//             </div>

//             <h3 className="font-semibold">
//               Ready to audit your website?
//             </h3>

//             <p className="mt-2 text-sm text-slate-500">
//               Enter a localhost URL above and click Scan Website.
//             </p>
//           </section>
//         )}

//         {/* Footer */}
//         <footer className="mt-16 border-t border-white/10 py-6 text-center text-xs text-slate-500">
//           AuditorAI · Local Website Auditing Platform
//         </footer>
//       </div>
//     </main>
//   );
// }

// /* Website Crawling Section */
// function CrawlSection({ crawl }: { crawl: CrawlResult }) {
//   return (
//     <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 sm:p-7">
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <div className="flex items-center gap-2 text-blue-400">
//             <Globe2 size={20} />
//             <span className="text-sm font-semibold">
//               WEBSITE CRAWLING ANALYSIS
//             </span>
//           </div>

//           <h4 className="mt-2 text-xl font-bold">
//             Website Crawl Report
//           </h4>

//           <p className="mt-1 text-sm text-slate-400">
//             Internal pages discovered and analyzed automatically
//           </p>
//         </div>

//         <span className="rounded-full bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
//           Crawl completed
//         </span>
//       </div>

//       {/* Crawl Statistics */}
//       <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
//         <CrawlStat
//           label="Pages scanned"
//           value={`${crawl.pagesScanned}/${crawl.maxPages}`}
//           color="blue"
//         />

//         <CrawlStat
//           label="Internal links"
//           value={crawl.totalInternalLinksDiscovered}
//           color="purple"
//         />

//         <CrawlStat
//           label="Average SEO score"
//           value={
//             crawl.averageSeoScore === null
//               ? "N/A"
//               : `${crawl.averageSeoScore}/100`
//           }
//           color="green"
//         />

//         <CrawlStat
//           label="Broken pages"
//           value={crawl.brokenPagesCount}
//           color="red"
//         />
//       </div>

//       {/* Crawl Progress */}
//       <div className="mt-6">
//         <div className="mb-2 flex items-center justify-between text-xs">
//           <span className="text-slate-400">Pages scanned</span>
//           <span className="font-semibold text-slate-300">
//             {crawl.pagesScanned} of {crawl.maxPages}
//           </span>
//         </div>

//         <div className="h-2 overflow-hidden rounded-full bg-white/10">
//           <div
//             className="h-full rounded-full bg-blue-500"
//             style={{
//               width: `${
//                 crawl.maxPages > 0
//                   ? Math.min(
//                       100,
//                       (crawl.pagesScanned / crawl.maxPages) * 100
//                     )
//                   : 0
//               }%`,
//             }}
//           />
//         </div>
//       </div>

//       {/* Discovered Pages */}
//       <div className="mt-8">
//         <div className="mb-4 flex items-center justify-between gap-3">
//           <h5 className="font-semibold">Discovered Pages</h5>

//           <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
//             {crawl.pages.length} pages
//           </span>
//         </div>

//         {crawl.pages.length === 0 ? (
//           <p className="rounded-xl bg-white/5 p-4 text-sm text-slate-400">
//             No pages were returned by the crawler.
//           </p>
//         ) : (
//           <div className="space-y-3">
//             {crawl.pages.map((page, index) => (
//               <CrawledPageCard
//                 key={`${page.url}-${index}`}
//                 page={page}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Broken Pages */}
//       <div className="mt-8">
//         <div className="mb-4 flex items-center justify-between gap-3">
//           <div className="flex items-center gap-2">
//             <AlertCircle size={18} className="text-red-400" />
//             <h5 className="font-semibold">Broken Pages</h5>
//           </div>

//           <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
//             {crawl.brokenPagesCount} found
//           </span>
//         </div>

//         {crawl.brokenPages.length === 0 ? (
//           <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-400">
//             <CheckCircle2 size={18} />
//             No broken pages were reported by the crawler.
//           </div>
//         ) : (
//           <div className="space-y-2">
//             {crawl.brokenPages.map((page, index) => (
//               <div
//                 key={`${page.url}-${index}`}
//                 className="rounded-xl border border-red-500/10 bg-red-500/5 p-4"
//               >
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <span className="rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-400">
//                     {page.status ?? "Error"}
//                   </span>

//                   <span className="text-xs text-red-300">
//                     Broken page
//                   </span>
//                 </div>

//                 <p className="mt-3 break-all text-sm text-slate-300">
//                   {page.url}
//                 </p>

//                 {page.error && (
//                   <p className="mt-2 break-words text-xs leading-5 text-slate-500">
//                     {page.error}
//                   </p>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {crawl.completedAt && (
//         <p className="mt-6 text-xs text-slate-500">
//           Crawl completed: {new Date(crawl.completedAt).toLocaleString()}
//         </p>
//       )}

//       <p className="mt-5 text-xs leading-5 text-slate-500">
//         Crawling is limited by the scanner&apos;s configured maximum
//         page count. A page reported as broken indicates a failed page
//         visit or HTTP error detected by the crawler.
//       </p>
//     </section>
//   );
// }

// /* Crawl Statistics Card */
// function CrawlStat({
//   label,
//   value,
//   color,
// }: {
//   label: string;
//   value: string | number;
//   color: "blue" | "purple" | "green" | "red";
// }) {
//   const colors = {
//     blue: "text-blue-400 bg-blue-500/10",
//     purple: "text-purple-400 bg-purple-500/10",
//     green: "text-emerald-400 bg-emerald-500/10",
//     red: "text-red-400 bg-red-500/10",
//   };

//   return (
//     <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
//       <p className="text-xs text-slate-400">{label}</p>

//       <p className={`mt-2 inline-flex rounded-lg px-2.5 py-1 text-2xl font-bold ${colors[color]}`}>
//         {value}
//       </p>
//     </div>
//   );
// }

// /* Crawled Page Card */
// function CrawledPageCard({ page }: { page: CrawledPage }) {
//   const successful = page.status !== null && page.status >= 200 && page.status < 400;

//   return (
//     <details className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
//       <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
//         <div className="flex min-w-0 flex-1 items-start gap-3">
//           <div className="mt-0.5 rounded-lg bg-blue-500/10 p-2 text-blue-400">
//             <FileSearch size={18} />
//           </div>

//           <div className="min-w-0">
//             <p className="break-all text-sm font-semibold text-slate-200">
//               {page.title || "Untitled page"}
//             </p>

//             <p className="mt-1 break-all text-xs text-slate-500">
//               {page.url}
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <span
//             className={`rounded-full px-3 py-1 text-xs font-semibold ${
//               successful
//                 ? "bg-emerald-500/10 text-emerald-400"
//                 : "bg-red-500/10 text-red-400"
//             }`}
//           >
//             HTTP {page.status ?? "Error"}
//           </span>

//           <ChevronDown
//             size={17}
//             className="text-slate-400 transition-transform group-open:rotate-180"
//           />
//         </div>
//       </summary>

//       <div className="space-y-4 border-t border-white/10 p-4">
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//           <div className="rounded-lg bg-white/5 p-3">
//             <p className="text-xs text-slate-500">SEO score</p>
//             <p className="mt-1 text-xl font-bold text-blue-400">
//               {page.seoScore === null ? "N/A" : `${page.seoScore}/100`}
//             </p>
//           </div>

//           <div className="rounded-lg bg-white/5 p-3">
//             <p className="text-xs text-slate-500">SEO issues</p>
//             <p className="mt-1 text-xl font-bold text-amber-400">
//               {page.seoIssues}
//             </p>
//           </div>

//           <div className="rounded-lg bg-white/5 p-3">
//             <p className="text-xs text-slate-500">Internal links</p>
//             <p className="mt-1 text-xl font-bold text-purple-400">
//               {page.internalLinksFound}
//             </p>
//           </div>
//         </div>

//         {page.error && (
//           <div className="rounded-lg bg-red-500/5 p-3">
//             <p className="text-xs font-semibold text-red-400">
//               Page error
//             </p>
//             <p className="mt-1 break-words text-sm text-slate-300">
//               {page.error}
//             </p>
//           </div>
//         )}
//       </div>
//     </details>
//   );
// }

// /* Responsive Testing Section */
// function ResponsiveSection({
//   responsive,
// }: {
//   responsive: ResponsiveResult[];
// }) {
//   const passed = responsive.filter(
//     (item) => item.status === "passed"
//   ).length;

//   const failed = responsive.filter(
//     (item) => item.status === "failed"
//   ).length;

//   const icons = {
//     Mobile: Smartphone,
//     Tablet: Tablet,
//     Laptop: Laptop,
//     Desktop: Monitor,
//   };

//   return (
//     <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 sm:p-7">
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <div className="flex items-center gap-2 text-cyan-400">
//             <Monitor size={20} />
//             <span className="text-sm font-semibold">
//               RESPONSIVE DESIGN ANALYSIS
//             </span>
//           </div>

//           <h4 className="mt-2 text-xl font-bold">
//             Responsive Testing
//           </h4>

//           <p className="mt-1 text-sm text-slate-400">
//             Layout and horizontal overflow checks across different screen sizes
//           </p>
//         </div>

//         <div className="text-right">
//           <p className="text-3xl font-bold text-cyan-400">
//             {responsive.length}
//           </p>
//           <p className="text-xs text-slate-400">Viewports tested</p>
//         </div>
//       </div>

//       {responsive.length === 0 ? (
//         <div className="mt-6 rounded-xl bg-amber-500/10 p-4 text-sm text-amber-300">
//           Responsive results are not available in this scan response.
//           Please check that the scanner API returns the responsive property.
//         </div>
//       ) : (
//         <>
//           <div className="mt-6 grid grid-cols-2 gap-3">
//             <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4">
//               <p className="text-xs text-slate-400">Passed</p>
//               <p className="mt-2 text-2xl font-bold text-emerald-400">
//                 {passed}
//               </p>
//             </div>

//             <div className="rounded-xl border border-red-500/10 bg-red-500/5 p-4">
//               <p className="text-xs text-slate-400">Failed</p>
//               <p className="mt-2 text-2xl font-bold text-red-400">
//                 {failed}
//               </p>
//             </div>
//           </div>

//           <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
//             {responsive.map((item) => {
//               const Icon =
//                 icons[item.viewport.name as keyof typeof icons] ?? Monitor;

//               const passedViewport = item.status === "passed";

//               return (
//                 <div
//                   key={`${item.viewport.name}-${item.viewport.width}`}
//                   className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
//                 >
//                   <div className="flex items-center justify-between gap-3">
//                     <div className="flex items-center gap-3">
//                       <div className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400">
//                         <Icon size={21} />
//                       </div>

//                       <div>
//                         <h5 className="font-semibold text-slate-200">
//                           {item.viewport.name}
//                         </h5>

//                         <p className="text-xs text-slate-500">
//                           {item.viewport.width} × {item.viewport.height}
//                         </p>
//                       </div>
//                     </div>

//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                         passedViewport
//                           ? "bg-emerald-500/10 text-emerald-400"
//                           : "bg-red-500/10 text-red-400"
//                       }`}
//                     >
//                       {passedViewport ? "Passed" : "Overflow detected"}
//                     </span>
//                   </div>

//                   <div className="mt-5">
//                     <div className="flex items-center justify-between">
//                       <span className="text-xs text-slate-400">
//                         Responsive score
//                       </span>

//                       <span
//                         className={`text-lg font-bold ${
//                           passedViewport
//                             ? "text-emerald-400"
//                             : "text-red-400"
//                         }`}
//                       >
//                         {item.score}/100
//                       </span>
//                     </div>

//                     <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
//                       <div
//                         className={`h-full rounded-full ${
//                           passedViewport
//                             ? "bg-emerald-500"
//                             : "bg-red-500"
//                         }`}
//                         style={{
//                           width: `${Math.min(100, Math.max(0, item.score))}%`,
//                         }}
//                       />
//                     </div>
//                   </div>

//                   <div className="mt-5 grid grid-cols-2 gap-3">
//                     <div className="rounded-lg bg-white/5 p-3">
//                       <p className="text-xs text-slate-500">
//                         Document width
//                       </p>
//                       <p className="mt-1 text-sm font-semibold text-slate-200">
//                         {item.documentWidth}px
//                       </p>
//                     </div>

//                     <div className="rounded-lg bg-white/5 p-3">
//                       <p className="text-xs text-slate-500">
//                         Document height
//                       </p>
//                       <p className="mt-1 text-sm font-semibold text-slate-200">
//                         {item.documentHeight}px
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-4 flex items-center justify-between text-xs">
//                     <span className="text-slate-400">
//                       Horizontal overflow
//                     </span>

//                     <span
//                       className={
//                         item.horizontalOverflow
//                           ? "font-semibold text-red-400"
//                           : "font-semibold text-emerald-400"
//                       }
//                     >
//                       {item.horizontalOverflow ? "Detected" : "Not detected"}
//                     </span>
//                   </div>

//                   {item.overflowingElements.length > 0 && (
//                     <details className="group mt-4 overflow-hidden rounded-lg border border-red-500/10 bg-red-500/5">
//                       <summary className="flex cursor-pointer list-none items-center justify-between gap-2 p-3 text-xs font-semibold text-red-300 [&::-webkit-details-marker]:hidden">
//                         <span>
//                           {item.overflowingElements.length} overflowing element(s)
//                         </span>

//                         <ChevronDown
//                           size={16}
//                           className="transition-transform group-open:rotate-180"
//                         />
//                       </summary>

//                       <div className="space-y-2 border-t border-red-500/10 p-3">
//                         {item.overflowingElements.map((element, index) => (
//                           <div
//                             key={`${element.selector}-${index}`}
//                             className="rounded-lg bg-black/20 p-3"
//                           >
//                             <p className="break-all text-xs font-semibold text-slate-200">
//                               {element.selector}
//                             </p>

//                             <p className="mt-1 text-xs text-slate-400">
//                               Tag: {element.tag}
//                             </p>

//                             <p className="mt-1 text-xs text-slate-400">
//                               Width: {element.width}px · Right edge: {element.right}px
//                             </p>
//                           </div>
//                         ))}
//                       </div>
//                     </details>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </>
//       )}

//       <p className="mt-5 text-xs leading-5 text-slate-500">
//         These automated checks identify horizontal overflow and elements extending beyond the viewport. They do not guarantee that every responsive layout issue has been detected.
//       </p>
//     </section>
//   );
// }

// /* Performance Audit Section */
// function PerformanceSection({
//   performance,
// }: {
//   performance: PerformanceResult;
// }) {
//   const score = performance.score;

//   const scoreColor =
//     score === null
//       ? "text-slate-400"
//       : score >= 90
//         ? "text-emerald-400"
//         : score >= 50
//           ? "text-amber-400"
//           : "text-red-400";

//   const progressColor =
//     score === null
//       ? "bg-slate-500"
//       : score >= 90
//         ? "bg-emerald-500"
//         : score >= 50
//           ? "bg-amber-500"
//           : "bg-red-500";

//   return (
//     <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 sm:p-7">
//       <div className="flex flex-wrap items-center justify-between gap-5">
//         <div>
//           <div className="flex items-center gap-2 text-amber-400">
//             <Activity size={20} />
//             <span className="text-sm font-semibold">
//               LIGHTHOUSE PERFORMANCE ANALYSIS
//             </span>
//           </div>

//           <h4 className="mt-2 text-xl font-bold">Performance Audit</h4>

//           <p className="mt-1 text-sm text-slate-400">
//             Website speed and loading performance powered by Lighthouse
//           </p>
//         </div>

//         <div className="text-right">
//           <p className={`text-4xl font-bold ${scoreColor}`}>
//             {score ?? "N/A"}
//             <span className="text-lg text-slate-400">/100</span>
//           </p>

//           <p className="text-xs text-slate-400">Performance score</p>
//         </div>
//       </div>

//       <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
//         <div
//           className={`h-full rounded-full transition-all ${progressColor}`}
//           style={{
//             width: `${
//               score === null
//                 ? 0
//                 : Math.min(100, Math.max(0, score))
//             }%`,
//           }}
//         />
//       </div>

//       <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         {performance.metrics.map((metric) => {
//           const good = metric.score !== null && metric.score >= 0.9;
//           const needsImprovement =
//             metric.score !== null && metric.score < 0.5;

//           const metricColor =
//             metric.score === null
//               ? "text-slate-400"
//               : good
//                 ? "text-emerald-400"
//                 : needsImprovement
//                   ? "text-red-400"
//                   : "text-amber-400";

//           const metricBackground =
//             metric.score === null
//               ? "bg-slate-500/10"
//               : good
//                 ? "bg-emerald-500/10"
//                 : needsImprovement
//                   ? "bg-red-500/10"
//                   : "bg-amber-500/10";

//           const status =
//             metric.score === null
//               ? "Not rated"
//               : good
//                 ? "Good"
//                 : needsImprovement
//                   ? "Needs improvement"
//                   : "Moderate";

//           return (
//             <div
//               key={metric.id}
//               className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
//             >
//               <div className="flex items-start justify-between gap-2">
//                 <p className="text-sm font-medium text-slate-300">
//                   {metric.title}
//                 </p>

//                 <span
//                   className={`rounded-md px-2 py-1 text-[10px] font-semibold ${metricBackground} ${metricColor}`}
//                 >
//                   {status}
//                 </span>
//               </div>

//               <p className={`mt-4 text-2xl font-bold ${metricColor}`}>
//                 {metric.value}
//               </p>

//               <p className="mt-3 text-xs leading-5 text-slate-500">
//                 {metric.description}
//               </p>
//             </div>
//           );
//         })}
//       </div>

//       <div className="mt-6 rounded-xl border border-white/5 bg-white/[0.03] p-4">
//         <h5 className="font-semibold text-slate-200">
//           Performance Summary
//         </h5>

//         <p className="mt-2 text-sm leading-6 text-slate-400">
//           {score === null
//             ? "Lighthouse could not calculate a performance score for this scan."
//             : score >= 90
//               ? "Your website has good Lighthouse performance. Continue monitoring loading speed and browser responsiveness."
//               : score >= 50
//                 ? "Your website has moderate performance. Review metrics marked as needing improvement to make the experience faster."
//                 : "Your website has poor Lighthouse performance. Focus on reducing loading time, optimizing large content and reducing main-thread blocking."}
//         </p>
//       </div>

//       <div className="mt-5 space-y-2 text-xs text-slate-500">
//         <p className="break-all">
//           Final URL: {performance.finalUrl}
//         </p>

//         <p>
//           Lighthouse report generated:{" "}
//           {new Date(performance.fetchTime).toLocaleString()}
//         </p>
//       </div>

//       <p className="mt-5 text-xs leading-5 text-slate-500">
//         Performance scores can vary between runs depending on browser,
//         network conditions and website activity. This is an automated
//         Lighthouse assessment, not a guarantee of real-user performance.
//       </p>
//     </section>
//   );
// }

// /* Accessibility Section */
// function AccessibilitySection({
//   accessibility,
// }: {
//   accessibility: ScanResult["accessibility"];
// }) {
//   const scoreColor =
//     accessibility.score >= 90
//       ? "text-emerald-400"
//       : accessibility.score >= 70
//         ? "text-amber-400"
//         : "text-red-400";

//   const progressColor =
//     accessibility.score >= 90
//       ? "bg-emerald-500"
//       : accessibility.score >= 70
//         ? "bg-amber-500"
//         : "bg-red-500";

//   return (
//     <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 sm:p-7">
//       <div className="flex flex-wrap items-center justify-between gap-5">
//         <div>
//           <div className="flex items-center gap-2 text-purple-400">
//             <Accessibility size={20} />
//             <span className="text-sm font-semibold">
//               ACCESSIBILITY ANALYSIS
//             </span>
//           </div>

//           <h4 className="mt-2 text-xl font-bold">Accessibility Audit</h4>

//           <p className="mt-1 text-sm text-slate-400">
//             Automated accessibility checks powered by axe-core
//           </p>
//         </div>

//         <div className="text-right">
//           <p className={`text-4xl font-bold ${scoreColor}`}>
//             {accessibility.score}
//             <span className="text-lg text-slate-400">/100</span>
//           </p>

//           <p className="text-xs text-slate-400">Accessibility score</p>
//         </div>
//       </div>

//       <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
//         <div
//           className={`h-full rounded-full transition-all ${progressColor}`}
//           style={{
//             width: `${Math.min(100, Math.max(0, accessibility.score))}%`,
//           }}
//         />
//       </div>

//       <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
//         <AccessibilityStat label="Violations" value={accessibility.totalViolations} color="red" />
//         <AccessibilityStat label="Passed checks" value={accessibility.totalPasses} color="green" />
//         <AccessibilityStat label="Incomplete" value={accessibility.totalIncomplete} color="amber" />
//         <AccessibilityStat label="Issue categories" value={accessibility.issues.length} color="purple" />
//       </div>

//       <div className="mt-8">
//         <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h5 className="font-semibold">Accessibility Findings</h5>
//             <p className="mt-1 text-xs text-slate-500">
//               Expand an issue to inspect affected elements and suggested fixes.
//             </p>
//           </div>

//           <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
//             {accessibility.totalViolations} violations
//           </span>
//         </div>

//         {accessibility.issues.length === 0 ? (
//           <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-400">
//             <CheckCircle2 size={18} />
//             No accessibility violations detected by the automated checks.
//           </div>
//         ) : (
//           <div className="space-y-3">
//             {accessibility.issues.map((issue) => (
//               <AccessibilityIssueCard key={issue.id} issue={issue} />
//             ))}
//           </div>
//         )}
//       </div>

//       {accessibility.totalIncomplete > 0 && (
//         <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
//           <p className="text-sm font-semibold text-amber-400">
//             Manual review recommended
//           </p>

//           <p className="mt-1 text-xs leading-5 text-slate-400">
//             axe-core identified {accessibility.totalIncomplete} incomplete
//             check(s). These require human review and are not counted as
//             confirmed violations or passes.
//           </p>
//         </div>
//       )}

//       <p className="mt-5 text-xs leading-5 text-slate-500">
//         This score is based on automated checks and is not a certification
//         of WCAG compliance. Manual testing may identify additional issues.
//       </p>
//     </section>
//   );
// }

// /* Accessibility Summary Stat */
// function AccessibilityStat({
//   label,
//   value,
//   color,
// }: {
//   label: string;
//   value: number;
//   color: "red" | "green" | "amber" | "purple";
// }) {
//   const colors = {
//     red: "text-red-400 bg-red-500/10",
//     green: "text-emerald-400 bg-emerald-500/10",
//     amber: "text-amber-400 bg-amber-500/10",
//     purple: "text-purple-400 bg-purple-500/10",
//   };

//   return (
//     <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
//       <p className="text-xs text-slate-400">{label}</p>

//       <p className={`mt-2 inline-flex rounded-lg px-2.5 py-1 text-2xl font-bold ${colors[color]}`}>
//         {value}
//       </p>
//     </div>
//   );
// }

// /* Accessibility Issue Card */
// function AccessibilityIssueCard({
//   issue,
// }: {
//   issue: AccessibilityIssue;
// }) {
//   const severity = issue.impact ?? "unrated";

//   const severityClasses: Record<string, string> = {
//     critical: "bg-red-500/10 text-red-400 border-red-500/20",
//     serious: "bg-orange-500/10 text-orange-400 border-orange-500/20",
//     moderate: "bg-amber-500/10 text-amber-400 border-amber-500/20",
//     minor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
//     unrated: "bg-slate-500/10 text-slate-400 border-slate-500/20",
//   };

//   return (
//     <details className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
//       <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
//         <div className="flex min-w-0 flex-1 items-center gap-3">
//           <div className="rounded-lg bg-purple-500/10 p-2 text-purple-400">
//             <Accessibility size={18} />
//           </div>

//           <div className="min-w-0">
//             <p className="break-all text-sm font-semibold text-slate-200">
//               {issue.id}
//             </p>

//             <p className="mt-1 text-xs text-slate-400">
//               {issue.affectedElements.length} affected element(s)
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${severityClasses[severity]}`}>
//             {severity.toUpperCase()}
//           </span>

//           <ChevronDown
//             size={18}
//             className="text-slate-400 transition-transform group-open:rotate-180"
//           />
//         </div>
//       </summary>

//       <div className="space-y-4 border-t border-white/10 p-4">
//         <div>
//           <p className="text-sm font-medium text-slate-200">{issue.help}</p>
//           <p className="mt-2 text-sm leading-6 text-slate-400">
//             {issue.description}
//           </p>
//         </div>

//         <div>
//           <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
//             WCAG Tags
//           </p>

//           {issue.wcagTags.length === 0 ? (
//             <p className="text-xs text-slate-500">No WCAG tags supplied for this rule.</p>
//           ) : (
//             <div className="flex flex-wrap gap-2">
//               {issue.wcagTags.map((tag) => (
//                 <span key={tag} className="rounded-md bg-blue-500/10 px-2.5 py-1 text-xs text-blue-300">
//                   {tag}
//                 </span>
//               ))}
//             </div>
//           )}
//         </div>

//         <div>
//           <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//             Affected Elements
//           </p>

//           <div className="space-y-3">
//             {issue.affectedElements.map((element, index) => (
//               <div key={`${issue.id}-${index}`} className="rounded-lg border border-white/5 bg-[#080d19] p-3">
//                 <p className="mb-2 text-xs font-semibold text-slate-300">
//                   Element {index + 1}
//                 </p>

//                 <p className="mb-2 text-xs text-slate-500">HTML</p>

//                 <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-black/30 p-3 text-xs leading-5 text-emerald-300">
//                   {element.html}
//                 </pre>

//                 <p className="mb-2 mt-3 text-xs text-slate-500">CSS Selector</p>

//                 {element.target.map((selector, selectorIndex) => (
//                   <code key={`${selector}-${selectorIndex}`} className="mb-2 block break-all rounded-lg bg-white/5 p-3 text-xs text-blue-300">
//                     {selector}
//                   </code>
//                 ))}

//                 {element.failureSummary && (
//                   <>
//                     <p className="mb-2 mt-3 text-xs text-slate-500">Failure Details</p>
//                     <p className="whitespace-pre-wrap rounded-lg bg-red-500/5 p-3 text-xs leading-5 text-red-300">
//                       {element.failureSummary}
//                     </p>
//                   </>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         {issue.helpUrl && (
//           <a
//             href={issue.helpUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300"
//           >
//             View axe-core explanation
//             <ExternalLink size={15} />
//           </a>
//         )}
//       </div>
//     </details>
//   );
// }

// /* SEO Issue Card */
// function SeoIssueCard({ issue }: { issue: SeoIssue }) {
//   const severityClasses = {
//     critical: "bg-red-500/10 text-red-400",
//     warning: "bg-amber-500/10 text-amber-400",
//     info: "bg-blue-500/10 text-blue-400",
//   };

//   return (
//     <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
//       <div className="flex flex-wrap items-center justify-between gap-2">
//         <div>
//           <p className="text-xs text-slate-500">{issue.category}</p>
//           <h6 className="mt-1 font-semibold text-slate-200">{issue.title}</h6>
//         </div>

//         <span className={`rounded-full px-3 py-1 text-xs font-medium ${severityClasses[issue.severity]}`}>
//           {issue.severity.toUpperCase()}
//         </span>
//       </div>

//       <p className="mt-3 text-sm leading-6 text-slate-400">
//         {issue.description}
//       </p>

//       <div className="mt-3 rounded-lg bg-blue-500/5 p-3">
//         <p className="text-xs font-semibold text-blue-400">RECOMMENDATION</p>
//         <p className="mt-1 text-sm leading-6 text-slate-300">
//           {issue.recommendation}
//         </p>
//       </div>
//     </div>
//   );
// }

// /* Summary Card */
// function SummaryCard({
//   label,
//   value,
//   icon,
//   color,
// }: {
//   label: string;
//   value: string | number;
//   icon: React.ReactNode;
//   color: "blue" | "purple" | "red" | "orange";
// }) {
//   const colorClasses = {
//     blue: "bg-blue-500/10 text-blue-400",
//     purple: "bg-purple-500/10 text-purple-400",
//     red: "bg-red-500/10 text-red-400",
//     orange: "bg-orange-500/10 text-orange-400",
//   };

//   return (
//     <div className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
//       <div className="flex items-center justify-between">
//         <p className="text-sm text-slate-400">{label}</p>
//         <div className={`rounded-lg p-2 ${colorClasses[color]}`}>
//           {icon}
//         </div>
//       </div>

//       <p className="mt-4 text-3xl font-bold">{value}</p>
//     </div>
//   );
// }

// /* Information Row */
// function InfoRow({
//   label,
//   value,
// }: {
//   label: string;
//   value: string;
// }) {
//   return (
//     <div>
//       <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">
//         {label}
//       </p>

//       <p className="break-all text-sm leading-6 text-slate-300">
//         {value}
//       </p>
//     </div>
//   );
// }

// /* Browser Issue Panel */
// function IssuePanel({
//   title,
//   items,
//   emptyMessage,
// }: {
//   title: string;
//   items: string[];
//   emptyMessage: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
//       <div className="mb-5 flex items-center justify-between gap-3">
//         <div className="flex items-center gap-2">
//           <AlertCircle size={19} className="text-orange-400" />
//           <h4 className="font-semibold">{title}</h4>
//         </div>

//         <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
//           {items.length}
//         </span>
//       </div>

//       {items.length === 0 ? (
//         <div className="flex items-center gap-2 text-sm text-emerald-400">
//           <CheckCircle2 size={17} />
//           {emptyMessage}
//         </div>
//       ) : (
//         <div className="max-h-64 space-y-2 overflow-y-auto">
//           {items.map((item, index) => (
//             <div key={`${item}-${index}`} className="break-all rounded-lg bg-red-500/5 p-3 text-xs leading-5 text-red-300">
//               {item}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }






"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Code2,
  FileSearch,
  Globe2,
  Link2,
  Loader2,
  Search,
  ShieldCheck,
  XCircle,
  Image as ImageIcon,
  Accessibility,
  ChevronDown,
  ExternalLink,
  Smartphone,
  Tablet,
  Monitor,
  Laptop,
  Sparkles,
  Zap,
  Gauge,
  Bug,
  Layers,
  Check,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Types (unchanged)                                                   */
/* ------------------------------------------------------------------ */

type Heading = { tag: string; text: string };

type ScannedLink = { text: string; href: string };

type SeoIssue = {
  id: string;
  category: string;
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  recommendation: string;
};

type AccessibilityImpact =
  | "critical"
  | "serious"
  | "moderate"
  | "minor"
  | null;

type AccessibilityIssue = {
  id: string;
  impact: AccessibilityImpact;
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

type PerformanceMetric = {
  id: string;
  title: string;
  value: string;
  numericValue: number | null;
  score: number | null;
  description: string;
};

type PerformanceResult = {
  score: number | null;
  metrics: PerformanceMetric[];
  finalUrl: string;
  fetchTime: string;
};

type ResponsiveViewport = {
  name: string;
  width: number;
  height: number;
};

type ResponsiveResult = {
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

type CrawlResult = {
  success: boolean;
  startUrl: string;
  pagesScanned: number;
  maxPages: number;
  totalInternalLinksDiscovered: number;
  averageSeoScore: number | null;
  brokenPages: BrokenPage[];
  brokenPagesCount: number;
  pages: CrawledPage[];
  completedAt: string;
};

type ScanResult = {
  success: boolean;
  scannedUrl: string;
  finalUrl: string;
  status: number | null;
  title: string;
  description: string;
  headings: Heading[];
  links: ScannedLink[];
  images: { src: string; alt: string | null }[];
  canonicalUrl: string | null;
  seo: {
    score: number;
    totalChecks: number;
    passedChecks: number;
    issues: SeoIssue[];
  };
  accessibility: {
    score: number;
    totalViolations: number;
    totalPasses: number;
    totalIncomplete: number;
    issues: AccessibilityIssue[];
  };
  performance: PerformanceResult;
  responsive: ResponsiveResult[];
  crawl?: CrawlResult;
  consoleErrors: string[];
  failedRequests: string[];
  scannedAt: string;
};

const SCANNER_API = "http://127.0.0.1:4000/api/scan";

function isLocalhostUrl(value: string) {
  try {
    const parsed = new URL(value);
    return (
      ["http:", "https:"].includes(parsed.protocol) &&
      ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname) &&
      !parsed.username &&
      !parsed.password
    );
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Design tokens + helpers                                             */
/* ------------------------------------------------------------------ */

const surface =
  "rounded-2xl border border-white/10 bg-[#111a2b] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_10px_30px_-15px_rgba(0,0,0,0.6)]";

const sectionTitle = "text-xl font-bold tracking-tight";
const eyebrow =
  "text-[11px] font-semibold uppercase tracking-[0.14em]";

function scoreTone(score: number | null) {
  if (score === null) return "slate" as const;
  if (score >= 90) return "emerald" as const;
  if (score >= 50) return "amber" as const;
  return "red" as const;
}

const toneText: Record<string, string> = {
  slate: "text-slate-400",
  emerald: "text-emerald-400",
  amber: "text-amber-400",
  red: "text-red-400",
  blue: "text-blue-400",
  purple: "text-purple-400",
  cyan: "text-cyan-400",
  orange: "text-orange-400",
};

const toneBg: Record<string, string> = {
  slate: "bg-slate-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  red: "bg-red-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  cyan: "bg-cyan-500",
  orange: "bg-orange-500",
};

const toneRing: Record<string, string> = {
  slate: "stroke-slate-500",
  emerald: "stroke-emerald-500",
  amber: "stroke-amber-500",
  red: "stroke-red-500",
  blue: "stroke-blue-500",
  purple: "stroke-purple-500",
  cyan: "stroke-cyan-500",
  orange: "stroke-orange-500",
};

const toneSoft: Record<string, string> = {
  slate: "bg-slate-500/10 text-slate-300",
  emerald: "bg-emerald-500/10 text-emerald-300",
  amber: "bg-amber-500/10 text-amber-300",
  red: "bg-red-500/10 text-red-300",
  blue: "bg-blue-500/10 text-blue-300",
  purple: "bg-purple-500/10 text-purple-300",
  cyan: "bg-cyan-500/10 text-cyan-300",
  orange: "bg-orange-500/10 text-orange-300",
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [url, setUrl] = useState("http://localhost:3000");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleScan(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);

    const targetUrl = url.trim();

    if (!isLocalhostUrl(targetUrl)) {
      setError(
        "Please enter a valid localhost URL, such as http://localhost:3000"
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(SCANNER_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl, crawl: true }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Website scanning failed.");
      }

      setResult(data as ScanResult);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to connect to the scanner."
      );
    } finally {
      setLoading(false);
    }
  }

  const issueCount =
    (result?.consoleErrors.length ?? 0) + (result?.failedRequests.length ?? 0);

  const localhostPresets = useMemo(
    () => [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://127.0.0.1:8080",
    ],
    []
  );

  return (
    <main className="min-h-screen bg-[#080d19] text-slate-100 antialiased selection:bg-blue-500/30">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.20),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[320px] bg-[radial-gradient(ellipse_at_top_center,rgba(34,211,238,0.10),transparent_65%)]"
      />

      <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">
        {/* Header */}
        <header className="sticky top-0 z-20 -mx-5 mb-2 border-b border-white/10 bg-[#080d19]/80 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-900/40 ring-1 ring-white/10">
                <ShieldCheck size={24} />
                <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#080d19]" />
                </span>
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Auditor<span className="text-blue-400">AI</span>
                </h1>
                <p className="text-xs text-slate-400">
                  Local Website Audit Platform
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              Scanner connected
            </div>
          </div>
        </header>

        {/* Introduction */}
        <section className="py-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-300">
            <Activity size={14} />
            Website Analysis
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Find problems before{" "}
            <span className="relative inline-block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              your users do.
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
              />
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Scan your local development websites for technical issues, browser
            errors, SEO problems, accessibility issues, responsive design
            problems and more.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { icon: Search, label: "SEO", tone: "blue" },
              { icon: Accessibility, label: "Accessibility", tone: "purple" },
              { icon: Gauge, label: "Performance", tone: "amber" },
              { icon: Layers, label: "Crawling", tone: "cyan" },
              { icon: Bug, label: "Console & Network", tone: "orange" },
            ].map(({ icon: Icon, label, tone }) => (
              <span
                key={label}
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:border-white/20 hover:bg-white/10"
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full ${toneSoft[tone]}`}
                >
                  <Icon size={12} />
                </span>
                {label}
              </span>
            ))}
          </div>
        </section>

        {/* Scan Form */}
        <section className={`${surface} p-5 sm:p-7`}>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400 ring-1 ring-inset ring-blue-500/20">
              <Globe2 size={21} />
            </div>

            <div>
              <h3 className="font-semibold">Start a website audit</h3>
              <p className="text-xs text-slate-400">
                Enter your localhost development URL
              </p>
            </div>
          </div>

          <form onSubmit={handleScan}>
            <label
              htmlFor="website-url"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Website URL
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#080d19] px-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/25">
                <Search size={19} className="shrink-0 text-slate-500" />

                <input
                  id="website-url"
                  type="url"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="http://localhost:3000"
                  className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-blue-500 to-blue-600 px-6 text-sm font-semibold shadow-lg shadow-blue-900/40 transition hover:from-blue-400 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111a2b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Search size={18} />
                    Scan Website
                  </>
                )}
              </button>
            </div>

            {/* Quick presets */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="text-slate-500">Quick pick:</span>
              {localhostPresets.map((preset) => {
                const active = preset === url;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setUrl(preset)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] transition ${
                      active
                        ? "border-blue-500/40 bg-blue-500/15 text-blue-200"
                        : "border-white/10 bg-white/5 text-slate-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300"
                    }`}
                  >
                    {active && <Check size={11} />}
                    {preset}
                  </button>
                );
              })}
            </div>
          </form>

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-4 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
            >
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {loading && (
            <div
              aria-live="polite"
              className="mt-5 rounded-xl border border-blue-500/20 bg-blue-500/10 p-4"
            >
              <div className="flex items-center gap-3 text-sm text-blue-200">
                <Loader2 size={19} className="animate-spin" />
                Running a full audit — this may take a little longer…
              </div>

              <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-blue-400 to-transparent [animation:shimmer_1.5s_ease-in-out_infinite] motion-safe:animate-pulse" />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                {[
                  { icon: Bug, label: "Playwright" },
                  { icon: Gauge, label: "Lighthouse" },
                  { icon: Smartphone, label: "Responsive" },
                  { icon: Layers, label: "Crawl" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 text-slate-300"
                  >
                    <Icon size={13} className="text-blue-400" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Results */}
        {result && (
          <section className="mt-10 space-y-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 size={19} />
                  <span className="text-sm font-semibold">Scan completed</span>
                </div>

                <h3 className="mt-2 text-2xl font-bold">Audit results</h3>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock3 size={15} />
                {new Date(result.scannedAt).toLocaleString()}
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                label="HTTP Status"
                value={result.status ?? "N/A"}
                icon={<Globe2 size={20} />}
                color="blue"
              />
              <SummaryCard
                label="Links Found"
                value={result.links.length}
                icon={<Link2 size={20} />}
                color="purple"
              />
              <SummaryCard
                label="Console Errors"
                value={result.consoleErrors.length}
                icon={<Code2 size={20} />}
                color="red"
              />
              <SummaryCard
                label="Failed Requests"
                value={result.failedRequests.length}
                icon={<XCircle size={20} />}
                color="orange"
              />
            </div>

            {/* SEO */}
            <section className={`${surface} p-5 sm:p-7`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-blue-400">
                    <Search size={19} />
                    <span className={`${eyebrow} text-blue-400`}>
                      SEO Analysis
                    </span>
                  </div>
                  <h4 className={`mt-2 ${sectionTitle}`}>SEO Audit Score</h4>
                  <p className="mt-1 text-sm text-slate-400">
                    Based on {result.seo.totalChecks} automated checks
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <ScoreRing
                    value={result.seo.score}
                    tone="blue"
                    size={88}
                    label="SEO"
                  />
                  <div className="text-right">
                    <p className="text-xs text-slate-400">
                      {result.seo.passedChecks} of {result.seo.totalChecks}{" "}
                      passed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700"
                  style={{
                    width: `${Math.min(100, Math.max(0, result.seo.score))}%`,
                  }}
                />
              </div>

              <div className="mt-7">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h5 className="font-semibold">SEO Findings</h5>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {result.seo.issues.length} findings
                  </span>
                </div>

                {result.seo.issues.length === 0 ? (
                  <EmptySuccess message="All SEO checks passed!" />
                ) : (
                  <div className="space-y-3">
                    {result.seo.issues.map((issue) => (
                      <SeoIssueCard key={issue.id} issue={issue} />
                    ))}
                  </div>
                )}
              </div>
            </section>

            <AccessibilitySection accessibility={result.accessibility} />
            <PerformanceSection performance={result.performance} />
            <ResponsiveSection responsive={result.responsive ?? []} />
            {result.crawl && <CrawlSection crawl={result.crawl} />}

            {/* Page info + headings */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className={`${surface} p-5`}>
                <div className="mb-5 flex items-center gap-2">
                  <FileSearch size={19} className="text-blue-400" />
                  <h4 className="font-semibold">Page information</h4>
                </div>

                <div className="space-y-4">
                  <InfoRow label="Page title" value={result.title || "Not found"} />
                  <InfoRow
                    label="Description"
                    value={result.description || "Not found"}
                  />
                  <InfoRow
                    label="Canonical URL"
                    value={result.canonicalUrl || "Not found"}
                  />
                  <InfoRow label="Scanned URL" value={result.scannedUrl} />
                  <InfoRow label="Final URL" value={result.finalUrl} />
                </div>
              </div>

              <div className={`${surface} p-5`}>
                <div className="mb-5 flex items-center gap-2">
                  <Activity size={19} className="text-purple-400" />
                  <h4 className="font-semibold">Page headings</h4>
                </div>

                {result.headings.length === 0 ? (
                  <EmptyState message="No headings found." />
                ) : (
                  <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
                    {result.headings.map((heading, index) => (
                      <div
                        key={`${heading.tag}-${index}`}
                        className="flex items-start gap-3 rounded-lg bg-white/5 p-3"
                      >
                        <span className="rounded bg-blue-500/10 px-2 py-1 text-xs font-bold text-blue-400">
                          {heading.tag.toUpperCase()}
                        </span>
                        <p className="break-words text-sm text-slate-300">
                          {heading.text || "(Empty heading)"}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Images */}
            <div className={`${surface} p-5`}>
              <div className="mb-5 flex items-center gap-2">
                <ImageIcon size={19} className="text-blue-400" />
                <h4 className="font-semibold">
                  Collected images ({result.images.length})
                </h4>
              </div>

              {result.images.length === 0 ? (
                <EmptyState message="No images found." />
              ) : (
                <div className="space-y-2">
                  {result.images.map((image, index) => (
                    <div
                      key={`${image.src}-${index}`}
                      className="rounded-lg bg-white/5 p-3 transition hover:bg-white/[0.07]"
                    >
                      <p className="break-all text-xs text-slate-400">
                        {image.src}
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        Alt text: {image.alt?.trim() || "Missing alt text"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Browser issues */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <IssuePanel
                title="Console errors"
                items={result.consoleErrors}
                emptyMessage="No console errors detected."
              />
              <IssuePanel
                title="Failed network requests"
                items={result.failedRequests}
                emptyMessage="No failed requests detected."
              />
            </div>

            {/* Links */}
            <div className={`${surface} p-5`}>
              <div className="mb-5 flex items-center gap-2">
                <Link2 size={19} className="text-blue-400" />
                <h4 className="font-semibold">
                  Collected links ({result.links.length})
                </h4>
              </div>

              {result.links.length === 0 ? (
                <EmptyState message="No links found." />
              ) : (
                <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
                  {result.links.map((link, index) => (
                    <div
                      key={`${link.href}-${index}`}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white/5 p-3 transition hover:bg-white/[0.07]"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-200">
                          {link.text || "Unnamed link"}
                        </p>
                        <p className="mt-1 break-all text-xs text-slate-500">
                          {link.href}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-slate-500"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-blue-300" />
                <p className="text-sm font-semibold text-blue-300">
                  Advanced Website Crawling Enabled
                </p>
              </div>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                AuditorAI can discover internal pages and generate
                page-by-page SEO reports. AI-powered recommendations are planned
                for a future update.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <CheckCircle2 size={15} className="text-emerald-400" />
              {issueCount === 0
                ? "No console errors or failed requests detected in this scan."
                : `${issueCount} browser/network issue(s) detected.`}
            </div>
          </section>
        )}

        {/* Initial state */}
        {!result && !loading && (
          <section className="mt-8 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] py-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 ring-1 ring-inset ring-blue-500/20">
              <FileSearch size={27} />
            </div>
            <h3 className="font-semibold">Ready to audit your website?</h3>
            <p className="mt-2 text-sm text-slate-500">
              Enter a localhost URL above and click Scan Website.
            </p>
          </section>
        )}

        <footer className="mt-16 border-t border-white/10 py-6 text-center text-xs text-slate-500">
          <p>AuditorAI · Local Website Auditing Platform</p>
          <p className="mt-1 text-[11px] text-slate-600">
            Automated results · Not a substitute for manual QA
          </p>
        </footer>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Reusable UI                                                         */
/* ------------------------------------------------------------------ */

function ScoreRing({
  value,
  tone,
  size = 76,
  label,
}: {
  value: number | null;
  tone: "blue" | "purple" | "amber" | "emerald" | "red" | "cyan" | "slate";
  size?: number;
  label?: string;
}) {
  const safe = value === null ? 0 : Math.min(100, Math.max(0, value));
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div
      className="relative shrink-0 drop-shadow-[0_0_12px_rgba(59,130,246,0.18)]"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={6}
          className="stroke-white/10"
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={6}
          className={toneRing[tone]}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 700ms ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`tabular-nums text-base font-bold ${toneText[tone]}`}
        >
          {value ?? "N/A"}
        </span>
        {label && (
          <span className="text-[9px] uppercase tracking-wide text-slate-500">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white/5 p-4 text-sm text-slate-400">
      <AlertCircle size={16} className="text-slate-500" />
      {message}
    </div>
  );
}

function EmptySuccess({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/15 bg-emerald-500/10 p-4 text-sm text-emerald-400">
      <CheckCircle2 size={18} />
      {message}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Crawl                                                               */
/* ------------------------------------------------------------------ */

function CrawlSection({ crawl }: { crawl: CrawlResult }) {
  return (
    <section className={`${surface} p-5 sm:p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400">
            <Globe2 size={20} />
            <span className={`${eyebrow} text-blue-400`}>
              Website Crawling Analysis
            </span>
          </div>
          <h4 className={`mt-2 ${sectionTitle}`}>Website Crawl Report</h4>
          <p className="mt-1 text-sm text-slate-400">
            Internal pages discovered and analyzed automatically
          </p>
        </div>
        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
          Crawl completed
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <CrawlStat
          label="Pages scanned"
          value={`${crawl.pagesScanned}/${crawl.maxPages}`}
          color="blue"
        />
        <CrawlStat
          label="Internal links"
          value={crawl.totalInternalLinksDiscovered}
          color="purple"
        />
        <CrawlStat
          label="Average SEO score"
          value={
            crawl.averageSeoScore === null
              ? "N/A"
              : `${crawl.averageSeoScore}/100`
          }
          color="green"
        />
        <CrawlStat
          label="Broken pages"
          value={crawl.brokenPagesCount}
          color="red"
        />
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-slate-400">Pages scanned</span>
          <span className="font-semibold tabular-nums text-slate-300">
            {crawl.pagesScanned} of {crawl.maxPages}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700"
            style={{
              width: `${
                crawl.maxPages > 0
                  ? Math.min(100, (crawl.pagesScanned / crawl.maxPages) * 100)
                  : 0
              }%`,
            }}
          />
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h5 className="font-semibold">Discovered Pages</h5>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
            {crawl.pages.length} pages
          </span>
        </div>

        {crawl.pages.length === 0 ? (
          <EmptyState message="No pages were returned by the crawler." />
        ) : (
          <div className="space-y-3">
            {crawl.pages.map((page, index) => (
              <CrawledPageCard key={`${page.url}-${index}`} page={page} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle size={18} className="text-red-400" />
            <h5 className="font-semibold">Broken Pages</h5>
          </div>
          <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
            {crawl.brokenPagesCount} found
          </span>
        </div>

        {crawl.brokenPages.length === 0 ? (
          <EmptySuccess message="No broken pages were reported by the crawler." />
        ) : (
          <div className="space-y-2">
            {crawl.brokenPages.map((page, index) => (
              <div
                key={`${page.url}-${index}`}
                className="rounded-xl border border-red-500/15 border-l-4 border-l-red-500 bg-red-500/5 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-400">
                    {page.status ?? "Error"}
                  </span>
                  <span className="text-xs text-red-300">Broken page</span>
                </div>
                <p className="mt-3 break-all text-sm text-slate-300">
                  {page.url}
                </p>
                {page.error && (
                  <p className="mt-2 break-words text-xs leading-5 text-slate-500">
                    {page.error}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {crawl.completedAt && (
        <p className="mt-6 text-xs text-slate-500">
          Crawl completed: {new Date(crawl.completedAt).toLocaleString()}
        </p>
      )}

      <p className="mt-5 text-xs leading-5 text-slate-500">
        Crawling is limited by the scanner&apos;s configured maximum page count.
        A page reported as broken indicates a failed page visit or HTTP error
        detected by the crawler.
      </p>
    </section>
  );
}

function CrawlStat({
  label,
  value,
  color,
}: {
  label: string;
  value: string | number;
  color: "blue" | "purple" | "green" | "red";
}) {
  const colors = {
    blue: "text-blue-400 bg-blue-500/10 ring-blue-500/20",
    purple: "text-purple-400 bg-purple-500/10 ring-purple-500/20",
    green: "text-emerald-400 bg-emerald-500/10 ring-emerald-500/20",
    red: "text-red-400 bg-red-500/10 ring-red-500/20",
  };

  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4 transition hover:border-white/10 hover:bg-white/[0.05]">
      <p className="text-xs text-slate-400">{label}</p>
      <p
        className={`mt-2 inline-flex rounded-lg px-2.5 py-1 text-2xl font-bold tabular-nums ring-1 ring-inset ${colors[color]}`}
      >
        {value}
      </p>
    </div>
  );
}

function CrawledPageCard({ page }: { page: CrawledPage }) {
  const successful =
    page.status !== null && page.status >= 200 && page.status < 400;

  return (
    <details className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-white/20">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-blue-500/10 p-2 text-blue-400">
            <FileSearch size={18} />
          </div>
          <div className="min-w-0">
            <p className="break-all text-sm font-semibold text-slate-200">
              {page.title || "Untitled page"}
            </p>
            <p className="mt-1 break-all text-xs text-slate-500">{page.url}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              successful
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                successful ? "bg-emerald-400" : "bg-red-400"
              }`}
            />
            HTTP {page.status ?? "Error"}
          </span>
          <ChevronDown
            size={17}
            className="text-slate-400 transition-transform group-open:rotate-180"
          />
        </div>
      </summary>

      <div className="space-y-4 border-t border-white/10 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs text-slate-500">SEO score</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-blue-400">
              {page.seoScore === null ? "N/A" : `${page.seoScore}/100`}
            </p>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs text-slate-500">SEO issues</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-amber-400">
              {page.seoIssues}
            </p>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs text-slate-500">Internal links</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-purple-400">
              {page.internalLinksFound}
            </p>
          </div>
        </div>

        {page.error && (
          <div className="rounded-lg border border-red-500/10 bg-red-500/5 p-3">
            <p className="text-xs font-semibold text-red-400">Page error</p>
            <p className="mt-1 break-words text-sm text-slate-300">
              {page.error}
            </p>
          </div>
        )}
      </div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* Responsive                                                          */
/* ------------------------------------------------------------------ */

function ResponsiveSection({
  responsive,
}: {
  responsive: ResponsiveResult[];
}) {
  const passed = responsive.filter((item) => item.status === "passed").length;
  const failed = responsive.filter((item) => item.status === "failed").length;

  const icons = {
    Mobile: Smartphone,
    Tablet: Tablet,
    Laptop: Laptop,
    Desktop: Monitor,
  };

  return (
    <section className={`${surface} p-5 sm:p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400">
            <Monitor size={20} />
            <span className={`${eyebrow} text-cyan-400`}>
              Responsive Design Analysis
            </span>
          </div>
          <h4 className={`mt-2 ${sectionTitle}`}>Responsive Testing</h4>
          <p className="mt-1 text-sm text-slate-400">
            Layout and horizontal overflow checks across different screen sizes
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold tabular-nums text-cyan-400">
            {responsive.length}
          </p>
          <p className="text-xs text-slate-400">Viewports tested</p>
        </div>
      </div>

      {responsive.length === 0 ? (
        <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-300">
          Responsive results are not available in this scan response. Please
          check that the scanner API returns the responsive property.
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4">
              <p className="text-xs text-slate-400">Passed</p>
              <p className="mt-2 text-2xl font-bold tabular-nums text-emerald-400">
                {passed}
              </p>
            </div>
            <div className="rounded-xl border border-red-500/15 bg-red-500/5 p-4">
              <p className="text-xs text-slate-400">Failed</p>
              <p className="mt-2 text-2xl font-bold tabular-nums text-red-400">
                {failed}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {responsive.map((item) => {
              const Icon =
                icons[item.viewport.name as keyof typeof icons] ?? Monitor;
              const passedViewport = item.status === "passed";

              return (
                <div
                  key={`${item.viewport.name}-${item.viewport.width}`}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400 ring-1 ring-inset ring-cyan-500/20">
                        <Icon size={21} />
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-200">
                          {item.viewport.name}
                        </h5>
                        <p className="text-xs tabular-nums text-slate-500">
                          {item.viewport.width} × {item.viewport.height}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        passedViewport
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          passedViewport ? "bg-emerald-400" : "bg-red-400"
                        }`}
                      />
                      {passedViewport ? "Passed" : "Overflow detected"}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        Responsive score
                      </span>
                      <span
                        className={`text-lg font-bold tabular-nums ${
                          passedViewport ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {item.score}/100
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          passedViewport ? "bg-emerald-500" : "bg-red-500"
                        }`}
                        style={{
                          width: `${Math.min(100, Math.max(0, item.score))}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-white/5 p-3">
                      <p className="text-xs text-slate-500">Document width</p>
                      <p className="mt-1 text-sm font-semibold tabular-nums text-slate-200">
                        {item.documentWidth}px
                      </p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-3">
                      <p className="text-xs text-slate-500">Document height</p>
                      <p className="mt-1 text-sm font-semibold tabular-nums text-slate-200">
                        {item.documentHeight}px
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Horizontal overflow</span>
                    <span
                      className={
                        item.horizontalOverflow
                          ? "font-semibold text-red-400"
                          : "font-semibold text-emerald-400"
                      }
                    >
                      {item.horizontalOverflow ? "Detected" : "Not detected"}
                    </span>
                  </div>

                  {item.overflowingElements.length > 0 && (
                    <details className="group mt-4 overflow-hidden rounded-lg border border-red-500/15 bg-red-500/5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 bg-red-500/10 p-3 text-xs font-semibold text-red-300 [&::-webkit-details-marker]:hidden">
                        <span>
                          {item.overflowingElements.length} overflowing
                          element(s)
                        </span>
                        <ChevronDown
                          size={16}
                          className="transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="space-y-2 border-t border-red-500/10 p-3">
                        {item.overflowingElements.map((element, index) => (
                          <div
                            key={`${element.selector}-${index}`}
                            className="rounded-lg bg-black/20 p-3"
                          >
                            <p className="break-all text-xs font-semibold text-slate-200">
                              {element.selector}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              Tag: {element.tag}
                            </p>
                            <p className="mt-1 text-xs tabular-nums text-slate-400">
                              Width: {element.width}px · Right edge:{" "}
                              {element.right}px
                            </p>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      <p className="mt-5 text-xs leading-5 text-slate-500">
        These automated checks identify horizontal overflow and elements
        extending beyond the viewport. They do not guarantee that every
        responsive layout issue has been detected.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Performance                                                         */
/* ------------------------------------------------------------------ */

function PerformanceSection({
  performance,
}: {
  performance: PerformanceResult;
}) {
  const score = performance.score;
  const tone = scoreTone(score);

  return (
    <section className={`${surface} p-5 sm:p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-amber-400">
            <Activity size={20} />
            <span className={`${eyebrow} text-amber-400`}>
              Lighthouse Performance Analysis
            </span>
          </div>
          <h4 className={`mt-2 ${sectionTitle}`}>Performance Audit</h4>
          <p className="mt-1 text-sm text-slate-400">
            Website speed and loading performance powered by Lighthouse
          </p>
        </div>

        <div className="flex items-center gap-4">
          <ScoreRing value={score} tone={tone} size={88} label="Perf" />
          <div className="text-right">
            <p className="text-xs text-slate-400">Performance score</p>
          </div>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-700 ${toneBg[tone]}`}
          style={{
            width: `${
              score === null ? 0 : Math.min(100, Math.max(0, score))
            }%`,
          }}
        />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {performance.metrics.map((metric) => {
          const good = metric.score !== null && metric.score >= 0.9;
          const needsImprovement =
            metric.score !== null && metric.score < 0.5;

          const metricColor =
            metric.score === null
              ? "text-slate-400"
              : good
              ? "text-emerald-400"
              : needsImprovement
              ? "text-red-400"
              : "text-amber-400";

          const metricBackground =
            metric.score === null
              ? "bg-slate-500/10"
              : good
              ? "bg-emerald-500/10"
              : needsImprovement
              ? "bg-red-500/10"
              : "bg-amber-500/10";

          const metricBar =
            metric.score === null
              ? "bg-slate-500"
              : good
              ? "bg-emerald-500"
              : needsImprovement
              ? "bg-red-500"
              : "bg-amber-500";

          const status =
            metric.score === null
              ? "Not rated"
              : good
              ? "Good"
              : needsImprovement
              ? "Needs improvement"
              : "Moderate";

          return (
            <div
              key={metric.id}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-slate-300">
                  {metric.title}
                </p>
                <span
                  className={`rounded-md px-2 py-1 text-[10px] font-semibold ${metricBackground} ${metricColor}`}
                >
                  {status}
                </span>
              </div>
              <p
                className={`mt-4 text-2xl font-bold tabular-nums ${metricColor}`}
              >
                {metric.value}
              </p>

              <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full ${metricBar}`}
                  style={{
                    width: `${
                      metric.score === null
                        ? 0
                        : Math.min(100, Math.max(0, metric.score * 100))
                    }%`,
                  }}
                />
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                {metric.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-white/5 bg-white/[0.03] p-4">
        <h5 className="font-semibold text-slate-200">Performance Summary</h5>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          {score === null
            ? "Lighthouse could not calculate a performance score for this scan."
            : score >= 90
            ? "Your website has good Lighthouse performance. Continue monitoring loading speed and browser responsiveness."
            : score >= 50
            ? "Your website has moderate performance. Review metrics marked as needing improvement to make the experience faster."
            : "Your website has poor Lighthouse performance. Focus on reducing loading time, optimizing large content and reducing main-thread blocking."}
        </p>
      </div>

      <div className="mt-5 space-y-2 text-xs text-slate-500">
        <p className="break-all">Final URL: {performance.finalUrl}</p>
        <p>
          Lighthouse report generated:{" "}
          {new Date(performance.fetchTime).toLocaleString()}
        </p>
      </div>

      <p className="mt-5 text-xs leading-5 text-slate-500">
        Performance scores can vary between runs depending on browser, network
        conditions and website activity. This is an automated Lighthouse
        assessment, not a guarantee of real-user performance.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Accessibility                                                       */
/* ------------------------------------------------------------------ */

function AccessibilitySection({
  accessibility,
}: {
  accessibility: ScanResult["accessibility"];
}) {
  const tone =
    accessibility.score >= 90
      ? ("emerald" as const)
      : accessibility.score >= 70
      ? ("amber" as const)
      : ("red" as const);

  return (
    <section className={`${surface} p-5 sm:p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-purple-400">
            <Accessibility size={20} />
            <span className={`${eyebrow} text-purple-400`}>
              Accessibility Analysis
            </span>
          </div>
          <h4 className={`mt-2 ${sectionTitle}`}>Accessibility Audit</h4>
          <p className="mt-1 text-sm text-slate-400">
            Automated accessibility checks powered by axe-core
          </p>
        </div>

        <div className="flex items-center gap-4">
          <ScoreRing
            value={accessibility.score}
            tone={tone}
            size={88}
            label="A11y"
          />
          <div className="text-right">
            <p className="text-xs text-slate-400">Accessibility score</p>
          </div>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-700 ${toneBg[tone]}`}
          style={{
            width: `${Math.min(100, Math.max(0, accessibility.score))}%`,
          }}
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <AccessibilityStat
          label="Violations"
          value={accessibility.totalViolations}
          color="red"
        />
        <AccessibilityStat
          label="Passed checks"
          value={accessibility.totalPasses}
          color="green"
        />
        <AccessibilityStat
          label="Incomplete"
          value={accessibility.totalIncomplete}
          color="amber"
        />
        <AccessibilityStat
          label="Issue categories"
          value={accessibility.issues.length}
          color="purple"
        />
      </div>

      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h5 className="font-semibold">Accessibility Findings</h5>
            <p className="mt-1 text-xs text-slate-500">
              Expand an issue to inspect affected elements and suggested fixes.
            </p>
          </div>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
            {accessibility.totalViolations} violations
          </span>
        </div>

        {accessibility.issues.length === 0 ? (
          <EmptySuccess message="No accessibility violations detected by the automated checks." />
        ) : (
          <div className="space-y-3">
            {accessibility.issues.map((issue) => (
              <AccessibilityIssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        )}
      </div>

      {accessibility.totalIncomplete > 0 && (
        <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <p className="text-sm font-semibold text-amber-400">
            Manual review recommended
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            axe-core identified {accessibility.totalIncomplete} incomplete
            check(s). These require human review and are not counted as
            confirmed violations or passes.
          </p>
        </div>
      )}

      <p className="mt-5 text-xs leading-5 text-slate-500">
        This score is based on automated checks and is not a certification of
        WCAG compliance. Manual testing may identify additional issues.
      </p>
    </section>
  );
}

function AccessibilityStat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: "red" | "green" | "amber" | "purple";
}) {
  const colors = {
    red: "text-red-400 bg-red-500/10 ring-red-500/20",
    green: "text-emerald-400 bg-emerald-500/10 ring-emerald-500/20",
    amber: "text-amber-400 bg-amber-500/10 ring-amber-500/20",
    purple: "text-purple-400 bg-purple-500/10 ring-purple-500/20",
  };

  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4 transition hover:border-white/10 hover:bg-white/[0.05]">
      <p className="text-xs text-slate-400">{label}</p>
      <p
        className={`mt-2 inline-flex rounded-lg px-2.5 py-1 text-2xl font-bold tabular-nums ring-1 ring-inset ${colors[color]}`}
      >
        {value}
      </p>
    </div>
  );
}

function AccessibilityIssueCard({ issue }: { issue: AccessibilityIssue }) {
  const severity = issue.impact ?? "unrated";

  const severityClasses: Record<string, string> = {
    critical: "bg-red-500/10 text-red-400 border-red-500/20",
    serious: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    moderate: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    minor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    unrated: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };

  const dotClasses: Record<string, string> = {
    critical: "bg-red-400",
    serious: "bg-orange-400",
    moderate: "bg-amber-400",
    minor: "bg-blue-400",
    unrated: "bg-slate-400",
  };

  return (
    <details className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-white/20">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="rounded-lg bg-purple-500/10 p-2 text-purple-400">
            <Accessibility size={18} />
          </div>
          <div className="min-w-0">
            <p className="break-all text-sm font-semibold text-slate-200">
              {issue.id}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {issue.affectedElements.length} affected element(s)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${severityClasses[severity]}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${dotClasses[severity]}`}
            />
            {severity.toUpperCase()}
          </span>
          <ChevronDown
            size={18}
            className="text-slate-400 transition-transform group-open:rotate-180"
          />
        </div>
      </summary>

      <div className="space-y-4 border-t border-white/10 bg-white/[0.015] p-4">
        <div>
          <p className="text-sm font-medium text-slate-200">{issue.help}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {issue.description}
          </p>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            WCAG Tags
          </p>
          {issue.wcagTags.length === 0 ? (
            <p className="text-xs text-slate-500">
              No WCAG tags supplied for this rule.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {issue.wcagTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-blue-500/10 px-2.5 py-1 text-xs text-blue-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Affected Elements
          </p>
          <div className="space-y-3">
            {issue.affectedElements.map((element, index) => (
              <div
                key={`${issue.id}-${index}`}
                className="rounded-lg border border-white/5 bg-[#080d19] p-3"
              >
                <p className="mb-2 text-xs font-semibold text-slate-300">
                  Element {index + 1}
                </p>

                <p className="mb-2 text-xs text-slate-500">HTML</p>
                <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-black/30 p-3 text-xs leading-5 text-emerald-300">
                  {element.html}
                </pre>

                <p className="mb-2 mt-3 text-xs text-slate-500">
                  CSS Selector
                </p>
                {element.target.map((selector, selectorIndex) => (
                  <code
                    key={`${selector}-${selectorIndex}`}
                    className="mb-2 block break-all rounded-lg bg-white/5 p-3 text-xs text-blue-300"
                  >
                    {selector}
                  </code>
                ))}

                {element.failureSummary && (
                  <>
                    <p className="mb-2 mt-3 text-xs text-slate-500">
                      Failure Details
                    </p>
                    <p className="whitespace-pre-wrap rounded-lg bg-red-500/5 p-3 text-xs leading-5 text-red-300">
                      {element.failureSummary}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {issue.helpUrl && (
          <a
            href={issue.helpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300"
          >
            View axe-core explanation
            <ExternalLink size={15} />
          </a>
        )}
      </div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* SEO Issue                                                           */
/* ------------------------------------------------------------------ */

function SeoIssueCard({ issue }: { issue: SeoIssue }) {
  const severityClasses = {
    critical: "bg-red-500/10 text-red-400",
    warning: "bg-amber-500/10 text-amber-400",
    info: "bg-blue-500/10 text-blue-400",
  };

  const accent = {
    critical: "border-l-red-500",
    warning: "border-l-amber-500",
    info: "border-l-blue-500",
  };

  return (
    <div
      className={`rounded-xl border border-white/10 border-l-4 bg-white/[0.03] p-4 transition hover:border-white/20 hover:bg-white/[0.05] ${accent[issue.severity]}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500">{issue.category}</p>
          <h6 className="mt-1 font-semibold text-slate-200">{issue.title}</h6>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${severityClasses[issue.severity]}`}
        >
          {issue.severity.toUpperCase()}
        </span>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-400">
        {issue.description}
      </p>

      <div className="mt-3 rounded-lg border border-blue-500/10 bg-blue-500/5 p-3">
        <div className="flex items-center gap-1.5">
          <Zap size={12} className="text-blue-400" />
          <p className="text-xs font-semibold text-blue-400">RECOMMENDATION</p>
        </div>
        <p className="mt-1 text-sm leading-6 text-slate-300">
          {issue.recommendation}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Summary + Info + Issues                                             */
/* ------------------------------------------------------------------ */

function SummaryCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: "blue" | "purple" | "red" | "orange";
}) {
  const colorClasses = {
    blue: "bg-blue-500/10 text-blue-400 ring-blue-500/20",
    purple: "bg-purple-500/10 text-purple-400 ring-purple-500/20",
    red: "bg-red-500/10 text-red-400 ring-red-500/20",
    orange: "bg-orange-500/10 text-orange-400 ring-orange-500/20",
  };

  return (
    <div
      className={`group ${surface} p-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:shadow-xl hover:shadow-black/40`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{label}</p>
        <div
          className={`rounded-lg p-2 ring-1 ring-inset ${colorClasses[color]}`}
        >
          {icon}
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold tabular-nums">{value}</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="break-all text-sm leading-6 text-slate-300">{value}</p>
    </div>
  );
}

function IssuePanel({
  title,
  items,
  emptyMessage,
}: {
  title: string;
  items: string[];
  emptyMessage: string;
}) {
  return (
    <div className={`${surface} p-5`}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertCircle size={19} className="text-orange-400" />
          <h4 className="font-semibold">{title}</h4>
        </div>
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="flex items-center gap-2 text-sm text-emerald-400">
          <CheckCircle2 size={17} />
          {emptyMessage}
        </div>
      ) : (
        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {items.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="break-all rounded-lg bg-red-500/5 p-3 text-xs leading-5 text-red-300"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}