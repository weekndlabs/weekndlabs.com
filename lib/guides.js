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
