import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

/**
 * Recursively walk generated sidebar items and copy `sidebar_icon` frontmatter
 * into `customProps.icon` so the sidebar rendering components pick it up.
 * Only applies to items that don't already have a customProps.icon set.
 */
function propagateFrontmatterIcons(items, docs) {
  return items.map(item => {
    if (item.type === 'doc' || item.type === 'ref') {
      const doc = docs.find(d => d.id === item.id || d.unversionedId === item.id);
      const fmIcon = doc?.frontMatter?.sidebar_icon;
      if (fmIcon && !item.customProps?.icon) {
        return { ...item, customProps: { ...item.customProps, icon: fmIcon } };
      }
      return item;
    }
    if (item.type === 'category' && item.items) {
      return { ...item, items: propagateFrontmatterIcons(item.items, docs) };
    }
    return item;
  });
}

/** @type {import('@docusaurus/types').DocusaurusConfig} */
const config = {
  title: 'Pendle Documentation',
  tagline: 'Pendle is a protocol that liberates future yield. It enables the tokenization and trading of future yield on a novel AMM designed to support assets with time decay.',
  url: 'https://docs.pendle.finance',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'ignore',
  onBrokenAnchors: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: 'pendle-finance',
  projectName: 'documentation',
  deploymentBranch: 'gh-pages',

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'llms-txt',
        href: '/llms.txt',
      },
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          id: 'default',
          path: 'docs/pendle-docs',
          breadcrumbs: true,
          routeBasePath: 'pendle-v2',
          sidebarPath: './docs/pendle-docs/sidebars.js',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          exclude: ['**/Boros/**'],
          async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
            const items = await defaultSidebarItemsGenerator(args);
            return propagateFrontmatterIcons(items, args.docs);
          },
        },
        gtag: {
          trackingID: 'G-6ZBS49V0YS',
          anonymizeIP: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: ['pendle-v2', 'pendle-v2-dev', 'pendle-academy', 'boros-docs', 'boros-dev', 'boros-academy'],
        docsDir: ['docs/pendle-docs', 'docs/pendle-dev-docs', 'docs/pendle-academy', 'docs/boros-docs', 'docs/boros-dev-docs', 'docs/boros-academy'],
        language: ['en', 'zh'],
        highlightSearchTermsOnTargetPage: false,
        explicitSearchResultPath: true,
        searchResultLimits: 8,
      },
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'pendle-v2-dev',
        path: 'docs/pendle-dev-docs',
        routeBasePath: 'pendle-v2-dev',
        sidebarPath: './docs/pendle-dev-docs/sidebars.js',
        breadcrumbs: true,
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const items = await defaultSidebarItemsGenerator(args);
          return propagateFrontmatterIcons(items, args.docs);
        },
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'boros-dev',
        path: 'docs/boros-dev-docs',
        routeBasePath: 'boros-dev',
        sidebarPath: './docs/boros-dev-docs/sidebars.js',
        breadcrumbs: true,
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const items = await defaultSidebarItemsGenerator(args);
          return propagateFrontmatterIcons(items, args.docs);
        },
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'pendle-academy',
        path: 'docs/pendle-academy',
        routeBasePath: 'pendle-academy',
        sidebarPath: './docs/pendle-academy/sidebars.js',
        breadcrumbs: true,
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const items = await defaultSidebarItemsGenerator(args);
          return propagateFrontmatterIcons(items, args.docs);
        },
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'boros-docs',
        path: 'docs/boros-docs',
        routeBasePath: 'boros-docs',
        sidebarPath: './docs/boros-docs/sidebars.js',
        breadcrumbs: true,
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const items = await defaultSidebarItemsGenerator(args);
          return propagateFrontmatterIcons(items, args.docs);
        },
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'boros-academy',
        path: 'docs/boros-academy',
        routeBasePath: 'boros-academy',
        sidebarPath: './docs/boros-academy/sidebars.js',
        breadcrumbs: true,
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const items = await defaultSidebarItemsGenerator(args);
          return propagateFrontmatterIcons(items, args.docs);
        },
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        // "CrossEx Terminal" was renamed to "Arbitrage with CrossEx"; keep the
        // old /boros-docs/crossex-terminal/* URLs working. createRedirects is
        // used (rather than a static list) so the /cn/ locale is covered too.
        createRedirects(existingPath) {
          // "Buyer Rewards" became "Protocol Incentives" (PT / YT / LP, any rate mode), and the
          // Dynamic Incentives page was retired when DIC stopped taking new campaigns.
          if (existingPath.endsWith('/pendle-v2/ProtocolMechanics/Mechanisms/ProtocolIncentives')) {
            return ['BuyerRewards', 'DynamicIncentives'].map((page) =>
              existingPath.replace(/ProtocolIncentives$/, page),
            );
          }
          // "Funding Rate Settlement" was renamed to "Rate Settlement" when
          // Boros expanded beyond single funding rates (Spread Markets).
          if (existingPath.endsWith('/boros-docs/about-boros/rate-settlement')) {
            return [existingPath.replace('/rate-settlement', '/funding-rate-settlement')];
          }
          if (existingPath.includes('/boros-docs/arbitrage-with-crossex/')) {
            return [
              existingPath.replace(
                '/boros-docs/arbitrage-with-crossex/',
                '/boros-docs/crossex-terminal/',
              ),
            ];
          }
          // The developer docs moved from /Developers/* and later
          // /pendle-v2/Developers/* to /pendle-v2-dev/*. GitHub Pages has no
          // server-side redirects, so map every old path to its new page.
          const devDocs = existingPath.match(/^(\/cn)?\/pendle-v2-dev(\/.*)$/);
          if (devDocs) {
            const [, locale = '', rest] = devDocs;
            const rests = [rest];
            // Old contract pages carried a doubled leaf, e.g.
            // /Developers/Contracts/StandardizedYield/StandardizedYield.
            const doubled = rest.match(/^\/Contracts\/(StandardizedYield|PendleMarket|YieldTokenization)$/);
            if (doubled) rests.push(`${rest}/${doubled[1]}`);
            if (rest === '/Backend/ApiOverview') {
              rests.push('/Backend/BackendAndHostedSDK', '/Backend');
            }
            if (rest === '/Overview') rests.push('');
            if (rest === '/Deployments') {
              for (const chain of ['Arbitrum', 'BNBChain', 'Ethereum']) {
                rests.push(`/DeployedContracts/${chain}`);
              }
              for (const chain of ['Arbitrum', 'BNBChain', 'Base', 'Berachain', 'Ethereum', 'Mantle', 'Optimism', 'Sonic']) {
                rests.push(`/Deployments/${chain}`);
              }
            }
            return rests.flatMap((r) => [
              `${locale}/Developers${r}`,
              `${locale}/pendle-v2/Developers${r}`,
            ]);
          }
          return undefined;
        },
      },
    ],
    [
      '@docusaurus/plugin-sitemap',
      {
        id: 'sitemap',
        lastmod: null,
        changefreq: 'weekly',
        priority: 0.5,
        ignorePatterns: ['/tags/**'],
        filename: 'sitemap.xml',
        createSitemapItems: async (params) => {
          const {defaultCreateSitemapItems, ...rest} = params;
          const items = await defaultCreateSitemapItems(rest);
          return items.filter((item) => !item.url.includes('/page/'));
        },
      },
    ],
  ],

  stylesheets: [
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.13.11/dist/katex.min.css",
      integrity: "sha384-Um5gpz1odJg5Z4HAmzPtgZKdTBHZdw8S29IecapCSB31ligYPhHQZMIlWLYQGVoc",
      crossorigin: "anonymous",
    },
    {
      href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block",
      rel: "stylesheet",
    },
  ],

  themeConfig:
  /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
  {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    docs:{
      sidebar: {
        hideable: false
      }
    },
    navbar: {
      logo: {
        alt: 'Pendle Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
      },
      title: 'Pendle Documentation',
      items: [
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Pages',
          items: [
            {
              label: 'Website',
              href: 'https://pendle.finance',
            },
            {
              label: 'App',
              href: 'https://app.pendle.finance',
            },
          ],
        },
        {
          title: 'Socials',
          items: [
            {
              label: 'Discord',
              href: 'https://discord.gg/888FMyfsPC',
            },
            {
              label: 'Twitter',
              href: 'https://twitter.com/pendle_fi/',
            },
            {
              label: 'Telegram',
              href: 'https://t.me/pendlefinance/',
            },
          ],
        },
        {
          title: 'About Us',
          items: [
            {
              label: 'Medium',
              href: 'https://medium.com/pendle/',
            },
            {
              label: 'Careers',
              href: 'https://angel.co/company/pendle_finance/',
            },
            {
              label: 'Media Kit',
              href: 'https://www.pendle.finance/brandguide',
            },
            {
              label: 'Audits',
              href: 'https://github.com/pendle-finance/pendle-core-v2-public/tree/main/audits'
            }
          ],
        },
      ],
      logo: {
        alt: 'Pendle Finance Logo',
        src: 'img/logo.svg',
        href: 'https://pendle.finance',
      },
      copyright: `Copyright © ${new Date().getFullYear()} Pendle Finance`,
    },
    prism: {
      additionalLanguages: ["solidity"],
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'cn'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en',
      },
      cn: {
        label: '中文',
        htmlLang: 'zh-CN',
      },
    },
  },
};

export default config;
