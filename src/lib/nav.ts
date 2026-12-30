export interface NavItem {
  title: string;
  href: string;
  description: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const DOCS_NAV: NavSection[] = [
  {
    title: 'Getting Started',
    items: [
      {
        title: 'Overview & Joining',
        href: '/',
        description: 'Address, version, game mode, access, and quick links.',
      },
      {
        title: "What's Different",
        href: '/whats-different/',
        description: 'Quick tour of how Cubic Oasis differs from stock Vanilla.',
      },
      {
        title: 'Client Mods',
        href: '/client-mods/',
        description: 'Optional client mods that pair well with the server.',
      },
    ],
  },
  {
    title: 'The World',
    items: [
      {
        title: 'World & Locations',
        href: '/world/',
        description: 'Central mushroom island, Nether roof hub, and map markers.',
      },
      {
        title: 'Digest & Leaderboards',
        href: '/digest-and-leaders/',
        description: 'Cubic Weekly Herald and the all-time and monthly leaderboards.',
      },
    ],
  },
  {
    title: 'Communication',
    items: [
      {
        title: 'Chat & Discord',
        href: '/chat/',
        description: 'Chat formatting, nicknames, and the two-way Discord bridge.',
      },
      {
        title: 'Voice & Audio',
        href: '/voice-and-audio/',
        description: 'Proximity voice chat, sculk interaction, and custom audio.',
      },
    ],
  },
  {
    title: 'Gameplay Changes',
    items: [
      {
        title: 'Building & Decoration',
        href: '/building/',
        description: 'PropSwap, armour stands, item frames, paintings, and map art.',
      },
      {
        title: 'Items & Crafting',
        href: '/items/',
        description: 'Vanilla Tweaks recipes, shulkers, item text, axes, and elytras.',
      },
      {
        title: 'Mobs & Villagers',
        href: '/mobs/',
        description: 'Villager tweaks, mob drops, heads, phantoms, and despawning.',
      },
      {
        title: 'Survival, Farming & Travel',
        href: '/survival/',
        description: 'Harvesting, sleep, AFK, Nether portals, and world tweaks.',
      },
    ],
  },
  {
    title: 'Technical',
    items: [
      {
        title: 'Settings & Seed',
        href: '/settings/',
        description: 'Non-default server properties, game rules, Carpet rules, and seed.',
      },
      {
        title: 'Under the Hood',
        href: '/under-the-hood/',
        description: 'Performance, proxy, map, admin, and monitoring setup.',
      },
      {
        title: 'Full Mod & Datapack List',
        href: '/mod-list/',
        description: 'Complete reference of every mod and datapack on the server.',
      },
    ],
  },
];

export const FLAT_NAV: NavItem[] = DOCS_NAV.flatMap((section) => section.items);

export function getPrevNext(pathname: string): { prev?: NavItem; next?: NavItem } {
  const normalized = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  const index = FLAT_NAV.findIndex((item) => item.href === normalized);
  if (index === -1) return {};
  return {
    prev: index > 0 ? FLAT_NAV[index - 1] : undefined,
    next: index < FLAT_NAV.length - 1 ? FLAT_NAV[index + 1] : undefined,
  };
}
