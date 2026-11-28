@'
# Security Policy

## Supported Versions

Security fixes are generally focused on the latest version of AuditorAI.

| Version | Supported |
|---------|-----------|
| Latest development version | Yes |
| Older versions | No |

## Reporting a Vulnerability

If you discover a security vulnerability in AuditorAI, please report it privately.

Do not publish sensitive vulnerability details in public GitHub issues.

Until a private security contact is configured, please use GitHub's private vulnerability reporting feature if it is enabled for the repository.

When reporting a vulnerability, include:

- A description of the vulnerability.
- Steps to reproduce it.
- Potential impact.
- Relevant logs or screenshots, with secrets and personal information removed.

## Security Considerations

AuditorAI uses browser automation to inspect websites.

When running scans:

- Only scan websites you own or have permission to test.
- Do not expose the scanner API publicly without appropriate security controls.
- Keep dependencies updated.
- Never commit API keys, passwords, tokens, or environment files.
- Review external URLs and redirects carefully.

## Responsible Disclosure

We appreciate responsible security research and will work to investigate and address valid reports.
'@ | Set-Content -Encoding utf8 SECURITY.md