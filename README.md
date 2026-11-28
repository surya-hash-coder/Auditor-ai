# AuditorAI

**Local Website Audit Platform**

Find problems before your users do.

AuditorAI is a website auditing platform designed to help developers identify technical issues, SEO problems, accessibility violations, performance bottlenecks, responsive design issues, and broken links.

It combines a web dashboard with a browser-based scanning engine to provide useful insights into website quality.

## Features

### Website Analysis
- HTTP status monitoring
- Website information and page analysis
- Internal and external link collection
- Image collection and inspection

### SEO Analysis
- Page title and meta description checks
- Heading structure analysis
- Link text checks
- SEO scoring and findings

### Accessibility Analysis
- Automated accessibility testing using axe-core
- Accessibility violation detection
- Passed and incomplete checks

### Performance Analysis
- Lighthouse performance audits
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Total Blocking Time (TBT)
- Cumulative Layout Shift (CLS)

### Responsive Testing
- Multiple viewport testing
- Horizontal overflow detection
- Responsive layout checks

### Website Crawling
- Internal page discovery
- Multi-page website scanning
- Broken page detection
- Page-level SEO analysis

### Browser Monitoring
- JavaScript console error collection
- Failed network request detection

## Tech Stack

| Component | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express |
| Browser automation | Playwright |
| Accessibility | axe-core |
| Performance | Lighthouse |
| Charts | Recharts |
| Icons | Lucide React |
| Validation | Zod |

## Project Structure

```text
auditor-ai/
├── apps/
│   ├── dashboard/       # Next.js dashboard
│   └── scanner/         # Website scanning engine
├── n8n/
├── reports/
├── package.json
├── package-lock.json
├── .gitignore
└── LICENSE
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd auditor-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the scanner

Open a terminal in the project root:

```bash
npm run dev:scanner
```

The scanner API is expected to run locally on port `4000`.

### 4. Start the dashboard

Open another terminal in the project root:

```bash
npm run dev:dashboard
```

Open the local URL displayed by Next.js in your terminal.

### Scanner API

The dashboard communicates with the scanner through:

```text
http://127.0.0.1:4000/api/scan
```

## Development

The project uses npm workspaces to manage the dashboard and scanner applications.

Run the dashboard independently:

```bash
npm run dev:dashboard
```

Run the scanner independently:

```bash
npm run dev:scanner
```

Build the scanner:

```bash
npm run build --workspace=apps/scanner
```

Build the dashboard:

```bash
npm run build --workspace=apps/dashboard
```

## Roadmap

Planned improvements for future releases:

- [ ] Exportable HTML, JSON and PDF reports
- [ ] Scan history and comparison
- [ ] Docker support
- [ ] Command-line interface (CLI)
- [ ] GitHub Actions integration
- [ ] Visual regression testing
- [ ] Extensible audit plugin system
- [ ] Optional AI-powered recommendations

## Contributing

Contributions, suggestions, bug reports and feature requests are welcome.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

## Security

If you discover a security vulnerability, please follow the instructions in [SECURITY.md](SECURITY.md).

## License

AuditorAI is intended to be released under the Apache License