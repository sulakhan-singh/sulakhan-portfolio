# Sulakhan Singh — QA Engineering Portfolio

A responsive Next.js portfolio featuring an animated avatar, spoken welcome, testing toolbox and eight QA and AI demonstration projects.

## Setup

Install Node.js 22.18 or newer, then run from the repository root.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run check
npm test
npm run build
```

## Configuration

Copy `apps/portfolio-web/.env.example` to `apps/portfolio-web/.env.local`. Set the optional public profile URLs and contact email. Set `NEXT_PUBLIC_RESUME_URL` to an approved public résumé URL to show the download links. No résumé is included in this public copy.

Project repository links are configured in `apps/portfolio-web/src/lib/repositories.json`. Each project has its own repository and README. Optional model and email integrations require your own server-side configuration.

The browser chooses an available English voice and may require a click before playing the welcome. Voice age depends on the device.

## Project repositories

- [ecommerce-automation](https://github.com/sulakhan-singh/ecommerce-automation)
- [api-automation](https://github.com/sulakhan-singh/api-automation)
- [cross-browser-automation](https://github.com/sulakhan-singh/cross-browser-automation)
- [cicd-automation](https://github.com/sulakhan-singh/cicd-automation)
- [autonomous-ai-testing-agent](https://github.com/sulakhan-singh/autonomous-ai-testing-agent)
- [playwright-mcp-assistant](https://github.com/sulakhan-singh/playwright-mcp-assistant)
- [ai-test-case-generator](https://github.com/sulakhan-singh/ai-test-case-generator)
- [llm-testing-framework](https://github.com/sulakhan-singh/llm-testing-framework)
