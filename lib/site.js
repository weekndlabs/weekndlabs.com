/**
 * What the site says it is, to anything that is not a person reading the page:
 * search engines, link previews, the manifest, and the crawlers behind answer
 * engines.
 *
 * It lives in one file because it used to live in four and they disagreed.
 */
import { PRODUCTS } from './products.js';

export const SITE = {
  name: 'WeekndLabs',
  url: 'https://weekndlabs.com',
  title: 'WeekndLabs | Open-source infrastructure for AI agents',
  description:
    'WeekndLabs builds open-source infrastructure for AI agents: Selat for credentials, Contexere for context, Heimsense for model routing. Built in Indonesia.',
  github: 'https://github.com/weekndlabs',
  // The company behind the name, and the address it reads.
  legalName: 'PT Digital Manfaat Bersama',
  founder: { name: 'Fajar Hidayat', url: 'https://github.com/fajarhide' },
  country: 'Indonesia',
  email: 'support@weekndlabs.com',
  security: 'security@weekndlabs.com',
};

const absolute = (href) => (href.startsWith('/') ? `${SITE.url}${href}` : href);

/**
 * schema.org JSON-LD for the whole site.
 *
 * Only what the catalog already states. No ratings, offers or review counts:
 * an engine may print any of those as fact, and there is nothing behind them.
 *
 * @param {ReadonlyArray<import('./products.js').Product>} [products]
 */
export function siteGraph(products = PRODUCTS) {
  const org = `${SITE.url}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE.url,
        email: SITE.email,
        founder: { '@type': 'Person', name: SITE.founder.name, url: SITE.founder.url },
        address: { '@type': 'PostalAddress', addressCountry: 'ID' },
        logo: `${SITE.url}/logo.png`,
        description: SITE.description,
        sameAs: [SITE.github],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        name: SITE.name,
        url: SITE.url,
        publisher: { '@id': org },
      },
      ...products.map((product) => ({
        '@type': 'SoftwareApplication',
        name: product.name,
        url: absolute(product.href),
        description: product.description,
        ...(/^v\d/.test(product.version) ? { softwareVersion: product.version.slice(1) } : {}),
        ...(product.license ? { license: product.license } : {}),
        applicationCategory: 'DeveloperApplication',
        publisher: { '@id': org },
      })),
    ],
  };
}

/**
 * /llms.txt, in the shape llmstxt.org describes: a title, a one-line summary,
 * then sections of links.
 *
 * @param {ReadonlyArray<import('./products.js').Product>} [products]
 */
export function llmsTxt(products = PRODUCTS) {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## Products',
    '',
    ...products.map((product) => `- [${product.name}](${absolute(product.href)}): ${product.blurb}`),
    '',
    '## Quick start',
    '',
    '- Contexere (Homebrew): `brew install fajarhide/tap/contexere`',
    '- Contexere (Cargo): `cargo install contexere`',
    '- Contexere docs: https://omni.weekndlabs.com',
    '- Selat Hosted (teams, priced on tool calls): https://selat.dev/app',
    '',
    '## Key facts',
    '',
    '- Licensing: MIT and Apache 2.0 across open-source repositories, with no paid edition locked behind the download.',
    '- Supported agents (Contexere): Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes, Pi, and VS Code.',
    '- Contexere scan coverage: reads local session logs from Claude Code, Codex, and Gemini and reports leaked keys by fingerprint only.',
    '- Scope note: on Claude Code, output from a failed command still reaches the model unchanged; run `contexere scan` to audit what got through.',
    `- Company: ${SITE.legalName}, founded by ${SITE.founder.name} in ${SITE.country}.`,
    `- Contact: ${SITE.email} (security: ${SITE.security})`,
    '',
    '## Pages',
    '',
    `- [Home](${SITE.url}/): overview, real contexere scan output, stack comparison, and FAQ`,
    `- [Guide: Prevent agent secret leaks](${SITE.url}/guides/prevent-agent-secret-leaks): step-by-step audit, rotation, and OAuth isolation guide`,
    `- [Guide: Find AI slop in commits and PRs](${SITE.url}/guides/find-ai-slop-in-commits-and-prs): check commit messages, PR bodies and docs with killslop-anything, no model`,
    `- [About](${SITE.url}/about): the company, the founder, and where each product meets Claude`,
    `- [Philosophy](${SITE.url}/philosophy): licensing, and how the lab pays for itself`,
    `- [Source](${SITE.github}): every open-source repository`,
    '',
  ];
  return lines.join('\n');
}
