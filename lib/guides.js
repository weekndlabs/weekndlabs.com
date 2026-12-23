/**
 * Every guide under /guides, newest first. The /guides index, the footer,
 * "Related guides", llms.txt and the sitemap test all read this list, so a
 * guide that is not here does not exist as far as the site is concerned.
 *
 * @typedef {object} Guide
 * @property {string} slug path under /guides/
 * @property {string} title the H1 and headline; with " | WeekndLabs" it must fit in 65 characters
 * @property {string} description meta description, 155 characters or fewer
 * @property {string} published ISO date
 * @property {string} modified ISO date
 */

/** @type {ReadonlyArray<Guide>} */
export const GUIDES = [
  {
    slug: 'find-the-app-slowing-your-mac',
    title: 'How to find the app slowing down your Mac',
    description:
      'Install Bubo, a macOS menu-bar monitor that names the app making your Mac slow and quits it in one click, and read what its panel shows.',
    published: '2026-12-23',
    modified: '2026-12-23',
  },
  {
    slug: 'check-your-financial-health-in-two-minutes',
    title: 'How to check your financial health in two minutes',
    description:
      'Fifin asks six questions in Indonesian and scores your emergency fund, installment load and savings rate out of 100, with one step for this week.',
    published: '2026-12-23',
    modified: '2026-12-23',
  },
  {
    slug: 'cut-agent-token-use',
    title: 'How to cut token use from noisy agent output',
    description:
      'Install Contexere so Claude Code, Codex and Gemini CLI get a short handle instead of a file they already read, then measure what it saved.',
    published: '2026-12-23',
    modified: '2026-12-23',
  },
  {
    slug: 'run-claude-code-on-other-models',
    title: 'How to run Claude Code on other models',
    description:
      'Point Claude Code at DeepSeek, Groq, OpenRouter, Ollama or any OpenAI-compatible endpoint with Heimsense, a single Go binary, and check that it answers.',
    published: '2026-12-23',
    modified: '2026-12-23',
  },
  {
    slug: 'share-one-oauth-grant-with-agents',
    title: 'How to give AI agents one shared OAuth grant',
    description:
      'Connect GitHub or Google once in Selat, give your agent one bearer over MCP or REST, and stop pasting personal access tokens into prompts.',
    published: '2026-12-23',
    modified: '2026-12-23',
  },
  {
    slug: 'write-pr-descriptions-from-the-diff',
    title: 'How to write PR descriptions from the diff',
    description:
      'Set up AI PR Describer in GitHub Actions so each pull request gets a description written from its diff, with any OpenAI-compatible model.',
    published: '2026-12-23',
    modified: '2026-12-23',
  },
  {
    slug: 'find-ai-slop-in-commits-and-prs',
    title: 'How to find AI slop in commits and PRs',
    description:
      'Check agent-written commit messages and PR bodies with killslop-anything: one npx command, no model, and each finding on a line you can check.',
    published: '2026-12-23',
    modified: '2026-12-23',
  },
  {
    slug: 'prevent-agent-secret-leaks',
    title: 'How to stop AI coding agents from leaking API keys',
    description:
      'Audit Claude Code, Codex, and Gemini session logs by fingerprint, redact keys in rewritten tool output, and replace pasted OAuth tokens with shared grants.',
    published: '2026-12-22',
    modified: '2026-12-22',
  },
];

export const guidePath = (slug) => `/guides/${slug}`;
