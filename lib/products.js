/**
 * The catalog, and the only place it is written down: llms.txt and the JSON-LD
 * graph both read it.
 *
 * @typedef {object} Product
 * @property {string} name
 * @property {string} version shipped version, or the stage when there is no number
 * @property {string} href where the product actually lives
 * @property {string} blurb one line, for llms.txt
 * @property {string} description one paragraph, for the JSON-LD graph
 * @property {string} [license] licence URL, only where it is stated
 */

/** @type {ReadonlyArray<Product>} */
export const PRODUCTS = [
  {
    name: 'Selat',
    version: 'v0.1.6',
    href: 'https://selat.weekndlabs.com',
    blurb: 'One OAuth grant your agents share, over MCP and REST alike.',
    description:
      "Every agent you write ends up holding somebody else's OAuth. Selat holds it instead: connect GitHub, Google or Discord once from a browser, and your agent keeps one bearer that never rotates under it. MCP and REST see the same catalog, so Claude Desktop and a runtime you wrote yourself call the same tools.",
  },
  {
    name: 'Contexere',
    version: 'v0.9.2',
    href: 'https://github.com/fajarhide/contexere',
    license: 'https://www.apache.org/licenses/LICENSE-2.0',
    blurb: 'Finds and redacts keys in agent output, and folds what the agent already read into a short handle.',
    description:
      'Shrinks noisy tool output, folds files an agent already read into a short handle, redacts keys in the output it rewrites and lists the keys agents already sent.',
  },
  {
    name: 'Heimsense',
    version: 'v0.1.3',
    href: 'https://github.com/fajarhide/heimsense',
    blurb: 'Point Claude Code at whichever model you want to pay for.',
    description:
      'Point Claude Code at any LLM. A Go proxy that routes your agent traffic to whichever model you actually want to pay for.',
  },
  {
    name: 'AI PR Describer',
    version: 'v1.1.4',
    href: 'https://github.com/marketplace/actions/ai-pull-request-describer',
    blurb: 'Reads the diff and writes the pull request description.',
    description:
      'Reads the diff and writes the pull request description. Any OpenAI-compatible model, one step from the Actions marketplace.',
  },
  {
    name: 'ForgePod',
    version: 'Beta',
    href: 'https://forgepod.dev',
    blurb: 'Ship the smallest thing that tests the assumption.',
    description:
      'Write down the assumption, ship the smallest thing that tests it, then watch what users do instead of what they said they would.',
  },
  {
    name: 'Bubo',
    version: 'v1.4',
    href: 'https://bubo.weekndlabs.com',
    blurb: 'Names the app making your Mac heavy and quits it.',
    description:
      'Names the app making your Mac heavy and quits it in one click. Menu bar only, no daemon.',
  },
  {
    name: 'Design System',
    version: 'v0.5.0',
    href: '/design',
    blurb: 'The colour, type and spacing tokens under everything here.',
    description:
      'Colour, type and spacing tokens behind every product here. A test fails the build when a contrast ratio drops below WCAG.',
  },
  {
    name: 'Fifin',
    version: 'Live',
    href: 'https://fifin.id',
    blurb: 'A two-minute financial health check, in Indonesian.',
    description:
      'A personal finance assistant for Indonesia. Six questions give a financial health score and one next step for the week. Built on the Claude API.',
  },
];
