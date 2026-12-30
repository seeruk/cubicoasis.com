export interface NavItem {
  title: string;
  href: string;
  description: string;
  icon: string;
  iconFallback?: string;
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
        icon: 'island',
        iconFallback: 'compass',
      },
      {
        title: "What's Different",
        href: '/whats-different/',
        description: 'Quick tour of how Cubic Oasis differs from stock Vanilla.',
        icon: 'sparkles',
        iconFallback: 'star',
      },
      {
        title: 'Client Mods',
        href: '/client-mods/',
        description: 'Optional client mods that pair well with the server.',
        icon: 'puzzle',
        iconFallback: 'download',
      },
    ],
  },
  {
    title: 'The World',
    items: [
      {
        title: 'World & Locations',
        href: '/world/',
        description: 'Where to find shared hubs, shops, portals, and map markers.',
        icon: 'map',
        iconFallback: 'compass',
      },
      {
        title: 'Digest & Leaderboards',
        href: '/digest-and-leaders/',
        description: 'How the weekly server digest and monthly/all-time rankings work.',
        icon: 'trophy',
        iconFallback: 'book',
      },
    ],
  },
  {
    title: 'Communication',
    items: [
      {
        title: 'Chat & Discord',
        href: '/chat/',
        description: 'Formatting, nicknames, and how chat connects with Discord.',
        icon: 'chat',
        iconFallback: 'message',
      },
      {
        title: 'Voice & Audio',
        href: '/voice-and-audio/',
        description: 'Optional proximity voice chat and custom in-game audio.',
        icon: 'mic',
        iconFallback: 'volume',
      },
    ],
  },
  {
    title: 'Gameplay Changes',
    items: [
      {
        title: 'Building & Decoration',
        href: '/building/',
        description: 'Tools and tweaks for finer control when building and decorating.',
        icon: 'tools',
        iconFallback: 'home',
      },
      {
        title: 'Items & Crafting',
        href: '/items/',
        description: 'Quality-of-life recipes, shulker shortcuts, and item tweaks.',
        icon: 'chest',
        iconFallback: 'box',
      },
      {
        title: 'Mobs & Villagers',
        href: '/mobs/',
        description: 'Changes to villager trading, mob drops, and mob behaviour.',
        icon: 'skull',
        iconFallback: 'users',
      },
      {
        title: 'Survival, Farming & Travel',
        href: '/survival/',
        description: 'Everyday tweaks for farming, skipping nights, AFK, and getting around.',
        icon: 'heart-container',
        iconFallback: 'leaf',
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
        icon: 'sliders',
        iconFallback: 'wrench',
      },
      {
        title: 'Under the Hood',
        href: '/under-the-hood/',
        description: 'Performance, proxy, map, admin, and monitoring setup.',
        icon: 'server',
        iconFallback: 'cpu',
      },
      {
        title: 'Full Mod & Datapack List',
        href: '/mod-list/',
        description: 'Complete reference of every mod and datapack on the server.',
        icon: 'list-box',
        iconFallback: 'file',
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
