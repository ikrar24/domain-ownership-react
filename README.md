# Domain Ownership Info (WHOIS/RDAP Lookup)

A small React.js app (Vite) that lets you enter a domain and fetches ownership/registration details
using the public **RDAP** service at `https://rdap.org/domain/<domain>` (no API key needed).

## Features
- Clean, modular React components with comments
- Input validation and helpful messages
- Loading and error states
- Copy-to-clipboard for key fields
- Mobile-friendly responsive layout
- Zero backend; direct fetch to RDAP API

## Run locally
```bash
npm i
npm run dev
```
Open the printed local URL (e.g., http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## Notes
- RDAP is the modern replacement for classic WHOIS. Response fields can vary per TLD/registry.
- CORS is enabled on rdap.org. If your network blocks it, you can proxy via `vite` or a tiny server.
