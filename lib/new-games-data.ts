import type {
  BingoData,
  BingoItem,
  Format,
  GameData,
  ImpostorData,
  ImpostorWord,
  MostLikelyData,
  MostLikelyPrompt,
  PriceData,
  PriceItem,
  WheelData,
  WheelPuzzle,
} from "./types";

export const BINGO_BANK: BingoItem[] = [
  { emoji: "🎅", label: "Santa Claus" },
  { emoji: "🤶", label: "Mrs. Claus" },
  { emoji: "🦌", label: "Rudolph" },
  { emoji: "🎄", label: "Christmas Tree" },
  { emoji: "⛄", label: "Snowman" },
  { emoji: "🍪", label: "Gingerbread" },
  { emoji: "🎁", label: "Gift Box" },
  { emoji: "🧦", label: "Stocking" },
  { emoji: "🍬", label: "Candy Cane" },
  { emoji: "🔔", label: "Jingle Bells" },
  { emoji: "⭐", label: "Tree Star" },
  { emoji: "❄️", label: "Snowflake" },
  { emoji: "🛷", label: "Santa's Sleigh" },
  { emoji: "🕯️", label: "Holiday Candle" },
  { emoji: "🧣", label: "Cozy Scarf" },
  { emoji: "🧤", label: "Winter Mittens" },
  { emoji: "☕", label: "Hot Cocoa" },
  { emoji: "🥛", label: "Milk & Cookies" },
  { emoji: "🎶", label: "Caroling" },
  { emoji: "🧝", label: "North Pole Elf" },
  { emoji: "🐧", label: "Penguin" },
  { emoji: "🐻‍❄️", label: "Polar Bear" },
  { emoji: "🏠", label: "Gingerbread House" },
  { emoji: "🔥", label: "Fireplace" },
  { emoji: "🎀", label: "Red Ribbon" },
  { emoji: "🌟", label: "North Star" },
  { emoji: "🧥", label: "Ugly Sweater" },
  { emoji: "🥧", label: "Apple Pie" },
  { emoji: "🍷", label: "Mulled Wine" },
  { emoji: "🚂", label: "Polar Express" },
  { emoji: "👼", label: "Christmas Angel" },
  { emoji: "🌿", label: "Mistletoe" },
  { emoji: "🪵", label: "Yule Log" },
  { emoji: "🎻", label: "Nutcracker" },
  { emoji: "🏔️", label: "North Pole" },
  { emoji: "✨", label: "Fairy Lights" },
];

export const MOST_LIKELY_BANK: MostLikelyPrompt[] = [
  { text: "Who is most likely to peek at their Christmas presents early?" },
  { text: "Who is most likely to re-gift a Christmas present?" },
  { text: "Who is most likely to buy all their gifts on Christmas Eve?" },
  { text: "Who is most likely to fall asleep right after Christmas dinner?" },
  { text: "Who is most likely to start playing Christmas music in October?" },
  { text: "Who is most likely to wear the ugliest Christmas sweater proudly?" },
  { text: "Who is most likely to eat the cookies left out for Santa?" },
  { text: "Who is most likely to cry during a cheesy Hallmark Christmas movie?" },
  { text: "Who is most likely to get way too competitive during family board games?" },
  { text: "Who is most likely to leave their Christmas tree up until March?" },
  { text: "Who is most likely to wrap a gift using a grocery bag or newspaper?" },
  { text: "Who is most likely to forget who a present is for?" },
  { text: "Who is most likely to drink the most hot cocoa or eggnog?" },
  { text: "Who is most likely to sing Christmas carols the loudest?" },
  { text: "Who is most likely to burn the Christmas cookies?" },
  { text: "Who is most likely to end up on Santa's Naughty List?" },
  { text: "Who is most likely to spend way too much money on gifts?" },
  { text: "Who is most likely to win a snowball fight?" },
  { text: "Who is most likely to keep wearing matching pajamas all week?" },
  { text: "Who is most likely to accidentally spoil a surprise gift?" },
  { text: "Who is most likely to be first awake on Christmas morning?" },
  { text: "Who is most likely to take 100 photos in front of the Christmas tree?" },
  { text: "Who is most likely to get caught shaking presents to guess what's inside?" },
  { text: "Who is most likely to blast Mariah Carey on November 1st?" },
  { text: "Who is most likely to bring the funniest White Elephant gift?" },
  { text: "Who is most likely to give everyone gift cards because they ran out of time?" },
  { text: "Who is most likely to lose at 'Whamageddon' on December 1st?" },
  { text: "Who is most likely to decorate their house so bright you can see it from space?" },
  { text: "Who is most likely to accidentally knock over the Christmas tree?" },
  { text: "Who is most likely to eat dessert before Christmas dinner?" },
  { text: "Who is most likely to insist 'Die Hard' is the best Christmas movie?" },
  { text: "Who is most likely to still have wrapping paper on their floor in January?" },
  { text: "Who is most likely to secretly steal the best gift in White Elephant?" },
  { text: "Who is most likely to dress their pet in a full Santa outfit?" },
];

export const IMPOSTOR_BANK: ImpostorWord[] = [
  { word: "Gingerbread House", category: "Holiday Food" },
  { word: "Candy Cane", category: "Holiday Food" },
  { word: "Eggnog", category: "Holiday Drink" },
  { word: "Hot Chocolate", category: "Holiday Drink" },
  { word: "Home Alone", category: "Christmas Movie" },
  { word: "The Grinch", category: "Christmas Character" },
  { word: "Elf on the Shelf", category: "Tradition" },
  { word: "Rudolph", category: "North Pole" },
  { word: "Ugly Sweater", category: "Clothing" },
  { word: "Mistletoe", category: "Decoration" },
  { word: "Chimney", category: "Santa's Route" },
  { word: "Snowball Fight", category: "Winter Activity" },
  { word: "Secret Santa", category: "Party Tradition" },
  { word: "Christmas Stocking", category: "Decoration" },
  { word: "The Polar Express", category: "Christmas Movie" },
  { word: "Jingle Bells", category: "Christmas Song" },
  { word: "Advent Calendar", category: "Tradition" },
  { word: "Nutcracker", category: "Holiday Classic" },
  { word: "Fruitcake", category: "Holiday Food" },
  { word: "Frosty the Snowman", category: "Christmas Character" },
  { word: "Wrapping Paper", category: "Gift Prep" },
  { word: "Christmas Caroling", category: "Tradition" },
  { word: "North Pole Workshop", category: "North Pole" },
  { word: "Ice Skating", category: "Winter Activity" },
  { word: "Buddy the Elf", category: "Christmas Character" },
  { word: "Mariah Carey", category: "Christmas Music" },
  { word: "Starbucks Red Cup", category: "Holiday Drink" },
  { word: "Die Hard", category: "Christmas Movie" },
  { word: "Snowman", category: "Winter Icon" },
  { word: "White Elephant", category: "Party Tradition" },
  { word: "Sleigh Ride", category: "Winter Activity" },
  { word: "Christmas Tree", category: "Decoration" },
  { word: "Peppermint Mocha", category: "Holiday Drink" },
  { word: "Mulled Wine", category: "Holiday Drink" },
  { word: "Matching Pajamas", category: "Clothing" },
  { word: "Snow Globe", category: "Decoration" },
];

export const WHEEL_BANK: WheelPuzzle[] = [
  { phrase: "JINGLE ALL THE WAY", category: "Holiday Phrase" },
  { phrase: "ALL I WANT FOR CHRISTMAS", category: "Classic Song" },
  { phrase: "HOME ALONE", category: "Christmas Movie" },
  { phrase: "DASHING THROUGH THE SNOW", category: "Song Lyric" },
  { phrase: "ROCKIN AROUND THE CHRISTMAS TREE", category: "Classic Song" },
  { phrase: "GINGERBREAD HOUSE", category: "Holiday Treat" },
  { phrase: "RUDOLPH THE RED NOSED REINDEER", category: "Christmas Character" },
  { phrase: "SILENT NIGHT HOLY NIGHT", category: "Classic Carol" },
  { phrase: "UGLY CHRISTMAS SWEATER", category: "Party Tradition" },
  { phrase: "THE POLAR EXPRESS", category: "Christmas Movie" },
  { phrase: "MILK AND COOKIES FOR SANTA", category: "Christmas Eve" },
  { phrase: "MIRACLE ON THIRTY FOURTH STREET", category: "Christmas Movie" },
  { phrase: "DECK THE HALLS", category: "Classic Carol" },
  { phrase: "WINTER WONDERLAND", category: "Holiday Song" },
  { phrase: "CHESTNUTS ROASTING ON AN OPEN FIRE", category: "Song Lyric" },
  { phrase: "SECRET SANTA GIFT EXCHANGE", category: "Office Party" },
  { phrase: "TWELVE DAYS OF CHRISTMAS", category: "Classic Carol" },
  { phrase: "A CHRISTMAS CAROL", category: "Holiday Story" },
  { phrase: "SANTA CLAUS IS COMING TO TOWN", category: "Classic Song" },
  { phrase: "MERRY CHRISTMAS AND HAPPY NEW YEAR", category: "Holiday Greeting" },
  { phrase: "LAST CHRISTMAS I GAVE YOU MY HEART", category: "Pop Song" },
  { phrase: "KEEP THE CHANGE YA FILTHY ANIMAL", category: "Movie Quote" },
  { phrase: "HOW THE GRINCH STOLE CHRISTMAS", category: "Christmas Movie" },
  { phrase: "FROSTY THE SNOWMAN", category: "Christmas Character" },
  { phrase: "FELIZ NAVIDAD", category: "Holiday Song" },
  { phrase: "WHITE ELEPHANT GIFT EXCHANGE", category: "Party Game" },
  { phrase: "ELF ON THE SHELF", category: "Holiday Tradition" },
  { phrase: "PEPPERMINT HOT CHOCOLATE", category: "Cozy Drink" },
  { phrase: "WALKING IN A WINTER WONDERLAND", category: "Song Lyric" },
  { phrase: "THE NIGHTMARE BEFORE CHRISTMAS", category: "Christmas Movie" },
];

export const PRICE_BANK: PriceItem[] = [
  { emoji: "🎄", name: "7.5 ft Pre-Lit Artificial Christmas Tree", price: 249, hint: "Full-size flocked pine with warm LEDs" },
  { emoji: "🧱", name: "LEGO Santa's Sleigh Building Set", price: 40, hint: "343 pieces with 4 reindeer figures" },
  { emoji: "🎅", name: "Giant 12-Foot Inflatable Yard Santa", price: 129, hint: "Includes built-in blower & LED lights" },
  { emoji: "🍪", name: "Deluxe Gingerbread House Decorating Kit", price: 18, hint: "Pre-baked panels, icing & candies" },
  { emoji: "🧥", name: "Light-Up Ugly Christmas Sweater", price: 45, hint: "Knitted sweater with blinking LEDs" },
  { emoji: "☕", name: "Gourmet Hot Chocolate Bomb Gift Set (12-Pack)", price: 32, hint: "Belgian chocolate with mini marshmallows" },
  { emoji: "🚂", name: "Electric Around-the-Tree Christmas Train Set", price: 68, hint: "Real smoke, headlight & holiday sounds" },
  { emoji: "🕯️", name: "Luxury Pine & Cinnamon 3-Wick Holiday Candle", price: 28, hint: "45-hour burn time in glass jar" },
  { emoji: "🎁", name: "Jumbo 6-Roll Reversible Wrapping Paper Pack", price: 22, hint: "Heavyweight foil with grid lines" },
  { emoji: "🧦", name: "Set of 4 Personalized Knit Christmas Stockings", price: 36, hint: "18-inch cable-knit red & cream" },
  { emoji: "🥧", name: "KitchenAid Artisan Stand Mixer (Holiday Red)", price: 379, hint: "5-quart stainless steel bowl" },
  { emoji: "❄️", name: "Outdoor Snowflake Laser Light Projector", price: 54, hint: "Waterproof moving snow effect" },
  { emoji: "🎶", name: "Animated Singing & Dancing Santa Plush", price: 35, hint: "Sings Jingle Bell Rock" },
  { emoji: "🍫", name: "Lindt Chocolate Advent Calendar", price: 16, hint: "24 assorted Swiss chocolate truffles" },
  { emoji: "🦌", name: "2-Piece Lighted Wire Reindeer Lawn Set", price: 145, hint: "4-foot sparkling gold outdoor decor" },
  { emoji: "🍿", name: "Classic Home Alone 5-Movie Blu-ray Box Set", price: 30, hint: "Complete holiday movie collection" },
  { emoji: "🛏️", name: "Matching Family Flannel Christmas Pajamas (Set of 4)", price: 96, hint: "2 adult + 2 kids red plaid sets" },
  { emoji: "🔔", name: "Hand-Painted Glass Ornament Set (24-Piece)", price: 42, hint: "Vintage shatterproof keepsake box" },
  { emoji: "🧣", name: "100% Cashmere Tartan Plaid Winter Scarf", price: 110, hint: "Soft Scottish woven holiday scarf" },
  { emoji: "🥂", name: "Crystal Snowflake Champagne Flutes (Set of 4)", price: 58, hint: "Etched festive toast glasses" },
  { emoji: "🎮", name: "Nintendo Switch OLED Console", price: 349, hint: "7-inch OLED screen handheld console" },
  { emoji: "🎧", name: "Apple AirPods Pro (2nd Gen)", price: 249, hint: "Active noise cancellation earbuds" },
  { emoji: "☕", name: "Nespresso Vertuo Coffee & Espresso Machine", price: 179, hint: "One-touch holiday lattes at home" },
  { emoji: "🧸", name: "Giant 20-Inch Holiday Squishmallow Plush", price: 38, hint: "Ultra-soft collectible winter plush" },
  { emoji: "🧱", name: "LEGO Home Alone McCallister House (3,955 pcs)", price: 299, hint: "Iconic collector movie build set" },
  { emoji: "🥤", name: "Stanley Quencher 40oz Holiday Red Tumbler", price: 45, hint: "Insulated stainless steel straw cup" },
  { emoji: "📸", name: "Fujifilm Instax Mini 12 Instant Camera Bundle", price: 89, hint: "Instant party prints + film pack" },
  { emoji: "🕯️", name: "Jo Malone Pine & Eucalyptus Luxury Candle", price: 78, hint: "Designer festive home fragrance" },
];

function shuffle<T>(arr: T[]): T[] {
  const c = arr.slice();
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function generateBingoItems(count = 30): BingoItem[] {
  return shuffle(BINGO_BANK).slice(0, Math.max(24, Math.min(BINGO_BANK.length, count)));
}
export function generateMostLikelyPrompts(count = 12, existing: string[] = []): MostLikelyPrompt[] {
  const seen = new Set(existing.map((s) => s.trim().toLowerCase()));
  const fresh = MOST_LIKELY_BANK.filter((x) => !seen.has(x.text.toLowerCase()));
  const src = fresh.length >= count ? fresh : [...fresh, ...MOST_LIKELY_BANK];
  return shuffle(src).slice(0, count).map((x) => ({ ...x, time: 30 }));
}
export function generateImpostorWords(count = 10, existing: string[] = []): ImpostorWord[] {
  const seen = new Set(existing.map((s) => s.trim().toLowerCase()));
  const fresh = IMPOSTOR_BANK.filter((x) => !seen.has(x.word.toLowerCase()));
  const src = fresh.length >= count ? fresh : [...fresh, ...IMPOSTOR_BANK];
  return shuffle(src).slice(0, count).map((x) => ({ ...x }));
}
export function generateWheelPuzzles(count = 8, existing: string[] = []): WheelPuzzle[] {
  const seen = new Set(existing.map((s) => s.trim().toLowerCase()));
  const fresh = WHEEL_BANK.filter((x) => !seen.has(x.phrase.toLowerCase()));
  const src = fresh.length >= count ? fresh : [...fresh, ...WHEEL_BANK];
  return shuffle(src).slice(0, count).map((x) => ({ ...x }));
}
export function generatePriceItems(count = 10, existing: string[] = []): PriceItem[] {
  const seen = new Set(existing.map((s) => s.trim().toLowerCase()));
  const fresh = PRICE_BANK.filter((x) => !seen.has(x.name.toLowerCase()));
  const src = fresh.length >= count ? fresh : [...fresh, ...PRICE_BANK];
  return shuffle(src).slice(0, count).map((x) => ({ ...x }));
}

export function generateNewFormatData(format: Format, count: number): GameData | null {
  if (format === "bingo") return { items: generateBingoItems(Math.max(24, count)) } as BingoData;
  if (format === "mostlikely") return { prompts: generateMostLikelyPrompts(count) } as MostLikelyData;
  if (format === "impostor") return { words: generateImpostorWords(count) } as ImpostorData;
  if (format === "wheel") return { puzzles: generateWheelPuzzles(count) } as WheelData;
  if (format === "price") return { items: generatePriceItems(count) } as PriceData;
  return null;
}

/** Deterministically build a unique 5x5 Bingo card (25 cells, center [12] is -1 FREE) for a player in a round. */
export function buildPlayerBingoCard(itemCount: number, seedStr: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rng = () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const indices = Array.from({ length: itemCount }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const picked = indices.slice(0, 24);
  return [...picked.slice(0, 12), -1, ...picked.slice(12, 24)];
}

export const BINGO_LINES: number[][] = [
  // Rows
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24],
  // Cols
  [0, 5, 10, 15, 20],
  [1, 6, 11, 16, 21],
  [2, 7, 12, 17, 22],
  [3, 8, 13, 18, 23],
  [4, 9, 14, 19, 24],
  // Diagonals
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20],
];

export function hasWinningBingoLine(card: number[], markedCells: Set<number>, drawnIndices: Set<number>): boolean {
  return BINGO_LINES.some((line) =>
    line.every((pos) => {
      if (pos === 12) return true; // FREE space
      const itemIdx = card[pos];
      return markedCells.has(pos) && drawnIndices.has(itemIdx);
    })
  );
}

export const NEW_TEMPLATES: { slug: string; title: string; format: Format; teams: boolean; theme: string; data: GameData }[] = [
  {
    slug: "live-christmas-bingo",
    title: "Christmas Bingo",
    format: "bingo",
    teams: false,
    theme: "cranberry",
    data: { items: BINGO_BANK.slice(0, 32) },
  },
  {
    slug: "christmas-most-likely",
    title: "Most Likely To",
    format: "mostlikely",
    teams: false,
    theme: "pine",
    data: { prompts: MOST_LIKELY_BANK.slice(0, 15).map((p) => ({ ...p, time: 30 })) },
  },
  {
    slug: "secret-grinch-impostor",
    title: "Secret Grinch",
    format: "impostor",
    teams: false,
    theme: "midnight",
    data: { words: IMPOSTOR_BANK.slice(0, 14) },
  },
  {
    slug: "holiday-wheel-show",
    title: "Holiday Wheel",
    format: "wheel",
    teams: true,
    theme: "burgundy",
    data: { puzzles: WHEEL_BANK.slice(0, 10) },
  },
  {
    slug: "christmas-price-is-right",
    title: "Price is Right",
    format: "price",
    teams: false,
    theme: "teal",
    data: { items: PRICE_BANK.slice(0, 12) },
  },
];

export const NEW_BLANKS: Partial<Record<Format, GameData>> = {
  bingo: { items: BINGO_BANK.slice(0, 28) },
  mostlikely: { prompts: [{ text: "Who is most likely to peek at their presents early?", time: 30 }] },
  impostor: { words: [{ word: "Gingerbread House", category: "Holiday Food" }] },
  wheel: { puzzles: [{ phrase: "JINGLE ALL THE WAY", category: "Holiday Phrase" }] },
  price: { items: [{ emoji: "🎄", name: "Artificial Christmas Tree", price: 199, hint: "7.5 ft pre-lit" }] },
};
