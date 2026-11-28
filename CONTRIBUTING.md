@'
# Contributing to AuditorAI

Thank you for your interest in contributing to AuditorAI!

We welcome bug reports, feature suggestions, documentation improvements, and code contributions.

## Getting Started

1. Fork the AuditorAI repository.
2. Clone your fork.
3. Install dependencies:

   npm install

4. Create a new branch for your changes:

   git checkout -b feature/your-feature-name

5. Make your changes and test them locally.

## Development

Start the scanner:

    npm run dev:scanner

Start the dashboard in another terminal:

    npm run dev:dashboard

## Pull Requests

Before submitting a pull request:

- Explain what your changes do.
- Keep changes focused and easy to review.
- Test affected functionality.
- Include screenshots for dashboard UI changes when useful.
- Update documentation when necessary.

## Reporting Bugs

When reporting a bug, include:

- A clear description of the issue.
- Steps to reproduce it.
- Expected and actual behavior.
- Relevant error messages or screenshots.

## Feature Suggestions

Please explain the problem your proposed feature solves and how it would benefit AuditorAI users.

## Code of Conduct

Be respectful, constructive, and welcoming to everyone.

Thank you for helping improve AuditorAI!
'@ | Set-Content -Encoding utf8 CONTRIBUTING.md