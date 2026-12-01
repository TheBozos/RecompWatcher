// The projects shown on the site. Everything else (README, status, platforms,
// screenshots, downloads) is pulled from GitHub at build time.
//
// Screenshots come from the README and from docs/screenshots/ in each repo.
//
// To add downloads before cutting a GitHub release, fill `downloads` by hand.
// Once a repo has a release, its assets show up automatically.

/** Default repo owner; set `owner` on a project made by someone else. */
export const OWNER = 'TheBozos';

/**
 * Auto-discovery: any public repo of these people carrying this topic shows
 * up without an entry below (title, serial, region and icon are worked out
 * from the repo). An entry below still wins, to set the title, colour or faces
 * by hand. Topic `recomp-tool` files a repo under tools instead of games.
 */
export const DISCOVER = {
  topic: 'recomp-watcher',
  owners: [OWNER, 'boubou666', 'Arzaroth'],
  /** "owner/repo" names never to show. */
  exclude: [] as string[],
};

export type Kind = 'game' | 'tool';

export interface ManualDownload {
  label: string;
  url: string;
  os?: 'windows' | 'linux' | 'macos' | 'any';
}

export interface ProjectConfig {
  slug: string;
  repo: string;
  /** Repo owner, when it is not OWNER (e.g. a fork's upstream). */
  owner?: string;
  title: string;
  /** Two to four letters drawn on the save icon. */
  short: string;
  kind: Kind;
  /** PS2 disc serial(s), e.g. SCUS-97111. */
  serial?: string;
  region?: string;
  /** Original system the project targets. */
  system: string;
  /** Icon hue, 0-360. */
  hue: number;
  /**
   * Repo paths of the images on the save icon's faces (front, right, back,
   * left). Without it, the first screenshots found in the repo are used; with
   * none at all, the icon shows `short`.
   */
  faces?: string[];
  downloads?: ManualDownload[];
}

export const projects: ProjectConfig[] = [
  {
    slug: 'twisted-metal-black',
    repo: 'TMB_Recomp',
    title: 'Twisted Metal: Black',
    short: 'TMB',
    kind: 'game',
    serial: 'SCUS-97101 · SCES-50360',
    region: 'NTSC-U · PAL',
    system: 'PlayStation 2',
    hue: 8,
    faces: [
      'docs/screenshots/story_menu.jpg',
      'docs/screenshots/match_night.jpg',
      'docs/screenshots/match_explosion.jpg',
      'docs/screenshots/intro_movie.jpg',
    ],
  },
  {
    slug: 'valkyrie-profile-2',
    repo: 'VP2S_Recomp',
    title: 'Valkyrie Profile 2: Silmeria',
    short: 'VP2',
    kind: 'game',
    serial: 'SLES-54645',
    region: 'PAL',
    system: 'PlayStation 2',
    hue: 205,
    faces: [
      'docs/screenshots/title.jpg',
      'docs/screenshots/field_town.jpg',
      'docs/screenshots/field_arch.jpg',
      'docs/screenshots/field_dialogue.jpg',
    ],
  },
  {
    slug: 'lotr-third-age',
    repo: 'TLOTR_TTA_Recomp',
    title: 'The Lord of the Rings: The Third Age',
    short: 'LotR',
    kind: 'game',
    serial: 'SLUS-21027',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 42,
    faces: [
      'docs/screenshots/2026-10-28-title-screen.png',
      'docs/screenshots/2026-10-29-black-rider.png',
      'docs/screenshots/2026-10-29-in-engine-forest.png',
      'docs/screenshots/2026-10-29-first-battle.png',
    ],
  },
  {
    slug: 'dark-cloud',
    repo: 'DC_Recomp',
    title: 'Dark Cloud',
    short: 'DC',
    kind: 'game',
    serial: 'SCUS-97111',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 268,
    faces: [
      'docs/screenshots/title-logo.png',
      'docs/screenshots/genie.png',
      'docs/screenshots/norune-night.png',
      'docs/screenshots/dungeon-scene.png',
    ],
  },
  {
    slug: 'jade-cocoon-2',
    repo: 'JC2_Recomp',
    title: 'Jade Cocoon 2',
    short: 'JC2',
    kind: 'game',
    serial: 'SLUS-20309',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 150,
    faces: [
      'docs/screenshots/jade-throne-room.png',
      'docs/screenshots/wormhole-forest.png',
      'docs/screenshots/first-scene-levant.png',
      'docs/screenshots/first-scene-room.png',
    ],
  },
  {
    slug: 'drakengard',
    repo: 'Drakengard_Recomp',
    owner: 'boubou666',
    title: 'Drakengard',
    short: 'DoD',
    kind: 'game',
    serial: 'SLES-52322',
    region: 'PAL',
    system: 'PlayStation 2',
    hue: 352,
  },
  // Ports on BozoEngine, in the TheBozos organisation (so the owner is the organisation, not one person).
  {
    slug: 'onimusha-warlords',
    repo: 'Onimusha_Recomp',
    owner: 'TheBozos',
    title: 'Onimusha: Warlords',
    short: 'ONI',
    kind: 'game',
    serial: 'SLUS-20018',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 120,
    faces: [
      'docs/screenshots/2026-11-23-bozo-title.png',
      'docs/screenshots/2026-11-23-bozo-combat.png',
      'docs/screenshots/2026-11-23-bozo-first-room-3d.png',
      'docs/screenshots/2026-11-23-bozo-kaede-samanosuke.png',
    ],
  },
  {
    slug: 'shinobido-way-of-the-ninja',
    repo: 'Shinobido_WOTN_Recomp',
    owner: 'TheBozos',
    title: 'Shinobido: Way of the Ninja',
    short: 'SHIN',
    kind: 'game',
    serial: 'SCES-53931',
    region: 'PAL',
    system: 'PlayStation 2',
    hue: 75,
    faces: [
      'docs/screenshots/2026-11-23-title-logo.png',
      'docs/screenshots/2026-11-23-gameplay-castle.png',
      'docs/screenshots/2026-11-24-combat.png',
      'docs/screenshots/2026-11-24-hideout.png',
    ],
  },
  {
    slug: 'amplitude',
    repo: 'Amplitude_Recomp',
    owner: 'TheBozos',
    title: 'Amplitude',
    short: 'AMP',
    kind: 'game',
    serial: 'SCUS-97258',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 330,
    faces: [
      'docs/screenshots/title-flyover.jpg',
      'docs/screenshots/gameplay.jpg',
      'docs/screenshots/select-song.jpg',
      'docs/screenshots/main-menu.jpg',
    ],
  },
  {
    slug: 'steambot-chronicles',
    repo: 'Steambot_Chronicles_Recomp',
    owner: 'TheBozos',
    title: 'Steambot Chronicles',
    short: 'STEAM',
    kind: 'game',
    serial: 'SLUS-21344',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 60,
    faces: [
      'docs/screenshots/2026-11-29-title.png',
      'docs/screenshots/2026-11-29-beach-gameplay.png',
      'docs/screenshots/2026-11-30-indoor-arena.png',
      'docs/screenshots/2026-12-01-seafront-platform.png',
    ],
  },
  {
    slug: 'breath-of-fire-dragon-quarter',
    repo: 'Breath_Of_Fire_Dragon_Quarter_Recomp',
    owner: 'TheBozos',
    title: 'Breath of Fire: Dragon Quarter',
    short: 'BOF',
    kind: 'game',
    serial: 'SLUS-20499',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 240,
    faces: [
      'docs/screenshots/main_menu.png',
      'docs/screenshots/first_battle.png',
      'docs/screenshots/dragon_battle.png',
      'docs/screenshots/lowsector_arrival.png',
    ],
  },
  // Arzaroth's ports.
  {
    slug: 'soulcalibur-3',
    repo: 'SoulCaliburIII_Recomp',
    title: 'Soulcalibur III',
    short: 'SC3',
    kind: 'game',
    serial: 'SLUS-21216',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 300,
    faces: [
      'docs/screenshots/title_screen.jpg',
      'docs/screenshots/fight.jpg',
      'docs/screenshots/versus.jpg',
      'docs/screenshots/chronicles_field.jpg',
    ],
  },
  {
    slug: 'fighting-for-one-piece',
    repo: 'FightingForOnePiece_Recomp',
    title: 'Fighting for One Piece',
    short: 'FfOP',
    kind: 'game',
    serial: 'SLPS-25545',
    region: 'NTSC-J',
    system: 'PlayStation 2',
    hue: 28,
    faces: [
      'docs/screenshots/title_screen.jpg',
      'docs/screenshots/fight.jpg',
      'docs/screenshots/character_select.jpg',
      'docs/screenshots/special_move.jpg',
    ],
  },
  {
    slug: 'smash-court-tennis-2',
    repo: 'SmashCourtTennisProTournament2_Recomp',
    title: 'Smash Court Tennis Pro Tournament 2',
    short: 'SCT2',
    kind: 'game',
    serial: 'SLUS-20933',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 95,
    faces: [
      'docs/screenshots/title_screen.jpg',
      'docs/screenshots/match_play.jpg',
      'docs/screenshots/player_select.jpg',
      'docs/screenshots/final_set.jpg',
    ],
  },
  {
    slug: 'champions-of-norrath',
    repo: 'ChampionsOfNorrath_Recomp',
    title: 'Champions of Norrath',
    short: 'CoN',
    kind: 'game',
    serial: 'SLUS-20565',
    region: 'NTSC-U',
    system: 'PlayStation 2',
    hue: 125,
  },
  {
    slug: 'bozoengine',
    repo: 'BozoEngine',
    owner: 'TheBozos',
    title: 'BozoEngine',
    short: 'BE',
    kind: 'tool',
    system: 'PlayStation 2',
    hue: 160,
  },
  {
    slug: 'recomp-tools',
    repo: 'Recomp_Tools',
    owner: 'TheBozos',
    title: 'Recomp Tools',
    short: 'RT',
    kind: 'tool',
    system: 'PlayStation 2',
    hue: 170,
  },
  {
    slug: 'ps2recomp',
    repo: 'PS2Recomp',
    title: 'PS2Recomp',
    short: 'EE',
    kind: 'tool',
    system: 'PlayStation 2',
    hue: 220,
  },
  {
    slug: 'ps2-network-recomp',
    repo: 'PS2_Network_Recomp',
    owner: 'boubou666',
    title: 'PS2 Network Recomp',
    short: 'NET',
    kind: 'tool',
    system: 'PlayStation 2',
    hue: 185,
  },
  {
    slug: 'virtual-boy-recomp',
    repo: 'VirtualBoyRecomp',
    owner: 'boubou666',
    title: 'VirtualBoyRecomp',
    short: 'VB',
    kind: 'tool',
    system: 'Virtual Boy',
    hue: 0,
  },
];
