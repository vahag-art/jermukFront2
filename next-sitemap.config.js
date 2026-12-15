/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: 'https://www.mosellearmenia.com',
  generateRobotsTxt: true,
  i18n: {
    locales: ['am', 'en', 'ru'],
    defaultLocale: 'am',
  },

  async additionalPaths(config) {
    const [blogsRes, roomsRes, facilitiesRes] = await Promise.all([
      fetch('https://www.mosellearmenia.com/api/blog'),
      fetch('https://www.mosellearmenia.com/api/room'),
      fetch('https://www.mosellearmenia.com/api/facility'),
    ]);

    const [blogs, rooms, facilities] = await Promise.all([
      blogsRes.json(),
      roomsRes.json(),
      facilitiesRes.json(),
    ]);

    const locales = ['am', 'en', 'ru'];

    const makeLocalizedEntries = (basePath) => {
      return locales.map((locale) => {
        const prefix = locale === 'am' ? '' : `/${locale}`;
        return {
          loc: `${prefix}${basePath}`,
          locale,
        };
      });
    };

    const blogPaths = blogs.flatMap((blog) => {
      const basePath = `/blog/${blog.alias}`;
      const alternates = makeLocalizedEntries(basePath);
      return alternates.map((entry) => ({
        loc: entry.loc,
        changefreq: 'weekly',
        priority: 0.9,
        alternateRefs: alternates.map((alt) => ({
          href: `https://www.mosellearmenia.com${alt.loc}`,
          hreflang: alt.locale,
        })),
      }));
    });

    const roomPaths = rooms.flatMap((room) => {
      const basePath = `/rooms/${room.alias}`;
      const alternates = makeLocalizedEntries(basePath);
      return alternates.map((entry) => ({
        loc: entry.loc,
        changefreq: 'weekly',
        priority: 0.8,
        alternateRefs: alternates.map((alt) => ({
          href: `https://www.mosellearmenia.com${alt.loc}`,
          hreflang: alt.locale,
        })),
      }));
    });

    const facilityPaths = facilities.flatMap((fac) => {
      const basePath = `/facilities/${fac.alias}`;
      const alternates = makeLocalizedEntries(basePath);
      return alternates.map((entry) => ({
        loc: entry.loc,
        changefreq: 'monthly',
        priority: 0.6,
        alternateRefs: alternates.map((alt) => ({
          href: `https://www.mosellearmenia.com${alt.loc}`,
          hreflang: alt.locale,
        })),
      }));
    });

    return [...blogPaths, ...roomPaths, ...facilityPaths];
  },
};

export default config;