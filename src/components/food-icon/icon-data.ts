// Drawings for the food icons, on a 48 x 48 grid.
// Each icon is a list of layers, painted in order from back to front.

export interface IconLayer {
  d: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

const GREEN = "#5F8A5C";
const LIGHT_GREEN = "#6E9767";
const STEM = "#7A6249";

const circle = (x: number, y: number, r: number, ry = r) =>
  `M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0Z`;
const dots = (points: [number, number][], r: number, ry = r) =>
  points.map(([x, y]) => circle(x, y, r, ry)).join("");
const shape = (d: string, fill: string): IconLayer => ({ d, fill });
const line = (d: string, stroke: string, strokeWidth: number): IconLayer => ({
  d,
  stroke,
  strokeWidth,
});

const stemAndLeaf = [
  shape("M24 11C26 4 33 3 38 5C36 11 30 14 24 11Z", LIGHT_GREEN),
  line("M24 13V8", STEM, 2.4),
];

/** Round fruit with a leaf: oranges, plums, lychees. */
const roundFruit = (color: string, shine: string): IconLayer[] => [
  shape(circle(24, 27, 17), color),
  shape(circle(18, 21, 3.4), shine),
  ...stemAndLeaf,
];

/** Two small round fruit: clementines, tangerines, apricots. */
const roundPair = (color: string, dark: string, shine: string): IconLayer[] => [
  shape(circle(32, 27, 12), dark),
  shape(circle(17, 31, 13), color),
  shape(circle(12.5, 26.5, 2.6), shine),
  shape("M17 19C18 12 24 11 28 13C26 18 22 21 17 19Z", LIGHT_GREEN),
];

/** Fruit with a crease down one side: peaches, nectarines. */
const creasedFruit = (color: string, blush: string): IconLayer[] => [
  shape("M24 13C33 8 43 16 41 28C39 38 31 44 24 44C17 44 9 38 7 28C5 16 15 8 24 13Z", color),
  shape("M24 13C33 8 43 16 41 28C39 38 31 44 24 44C31 36 32 22 24 13Z", blush),
  ...stemAndLeaf,
];

/** Half a citrus fruit, showing the segments. */
const citrusHalf = (peel: string, flesh: string): IconLayer[] => [
  shape(circle(24, 24, 19), peel),
  shape(circle(24, 24, 16), "#FBF3E4"),
  shape(circle(24, 24, 14), flesh),
  line("M24 10V38M11.9 17L36.1 31M11.9 31L36.1 17", "#FBF3E4", 2),
];

const lemonShape = (color: string, shine: string): IconLayer[] => [
  shape("M7 24C9 21 10 20 12 17C18 9 30 9 36 17C38 20 39 21 42 24C39 27 38 28 36 31C30 39 18 39 12 31C10 28 9 27 7 24Z", color),
  shape(circle(18, 19, 3.4, 2.4), shine),
];

const berryCluster = (color: string, dark: string, light: string): IconLayer[] => [
  shape(
    dots([[15, 21], [24, 19], [33, 21], [18, 29], [30, 29], [24, 37]], 5.6),
    dark
  ),
  shape(dots([[19, 24], [29, 24], [24, 31]], 5.4), color),
  shape(dots([[14, 19.5], [23, 17], [32, 19.5], [18, 23], [28, 23], [23, 30]], 1.4), light),
  shape("M24 15L14 13L20 9L24 4L28 9L34 13Z", GREEN),
];

/** Three beans; the color tells the varieties apart. */
const bean = (x: number, y: number, turn: 1 | -1) =>
  turn === 1
    ? `M${x} ${y}c-7-1-12 4-11 10c1 6 7 8 10 5c2-2 1-4 4-5c4-1 6-8-3-10Z`
    : `M${x} ${y}c7-1 12 4 11 10c-1 6-7 8-10 5c-2-2-1-4-4-5c-4-1-6-8 3-10Z`;
const beans = (color: string, dark: string, light: string): IconLayer[] => [
  shape(bean(20, 8, 1), color),
  shape(bean(29, 13, -1), dark),
  shape(bean(22, 27, 1), color),
  line("M13 14C13 12 14 11 16 11M36 19C36 17 35 16 33 16M15 33C15 31 16 30 18 30", light, 1.8),
];

const roundBeans = (color: string, dark: string, light: string): IconLayer[] => [
  shape(circle(16, 18, 9.5), color),
  shape(circle(33, 20, 9.5), dark),
  shape(circle(24, 34, 9.5), color),
  shape(dots([[13, 15], [30, 17], [21, 31]], 2.2), light),
];

const bowl = (food: string, bits: string): IconLayer[] => [
  shape(circle(24, 22, 18, 8), "#EBE0CF"),
  shape("M9 21C12 13 36 13 39 21C36 26 12 26 9 21Z", food),
  shape(dots([[17, 19], [24, 17.5], [31, 19.5], [21, 22], [28, 22.5]], 2.6, 1.7), bits),
  shape("M6 23C8 28 40 28 42 23C42 35 35 42 24 42C13 42 6 35 6 23Z", "#7D93A6"),
];

const pastaBowl = (pasta: string, dark: string): IconLayer[] => [
  shape("M7 23C8 12 17 8 24 8C31 8 40 12 41 23Z", pasta),
  line("M12 21C14 13 21 11 25 15C28 19 22 22 20 18M27 21C26 15 32 12 36 18M18 12C24 9 31 11 34 14", dark, 1.8),
  shape("M6 23H42C42 35 35 42 24 42C13 42 6 35 6 23Z", "#7D93A6"),
];

const pod = (color: string, pea: string): IconLayer[] => [
  shape("M5 34C8 18 24 6 43 9C44 26 28 42 9 40C6 39 5 37 5 34Z", color),
  shape(dots([[16, 32], [24, 25.5], [32, 18.5]], 4.8), pea),
  line("M41 11L45 6", GREEN, 2.6),
];

/** A single leaf with veins: spinach, arugula. */
const leaf = (color: string, vein: string): IconLayer[] => [
  shape("M24 3C34 9 39 19 35 28C33 33 28 35 24 35C20 35 15 33 13 28C9 19 14 9 24 3Z", color),
  line("M24 12V45M24 20L30 15M24 20L18 15M24 28L31 22M24 28L17 22", vein, 2.2),
];

/** A frilly head of leaves: lettuce, kale, greens. */
const frillyLeaf = (color: string, inner: string, vein: string): IconLayer[] => [
  shape(
    dots([[14, 14], [24, 9], [34, 14], [10, 24], [38, 24], [14, 32], [34, 32]], 7) +
      circle(24, 24, 15),
    color
  ),
  shape(dots([[19, 19], [29, 19], [18, 28], [30, 28]], 5.5) + circle(24, 23, 9), inner),
  line("M24 14V45M24 24L31 18M24 24L17 18M24 32L31 27M24 32L17 27", vein, 2.2),
];

const cabbageHead = (color: string, dark: string, vein: string): IconLayer[] => [
  shape(circle(24, 25, 19), dark),
  shape("M24 8C36 8 41 18 40 27C36 38 28 42 24 42C18 40 14 30 15 21C16 14 19 9 24 8Z", color),
  line("M24 42C22 32 25 20 31 13M24.5 30L34 25M25 35L17 27M27 22L20 17", vein, 2),
];

const sprig = (color: string): IconLayer[] => [
  line("M24 45V17M24 36L14 28M24 32L34 24M24 24L17 17", GREEN, 2.2),
  shape(
    dots([[24, 12], [18, 13], [30, 13], [13, 25], [9, 29], [35, 21], [39, 25], [16, 16]], 5),
    color
  ),
];

const cauliflowerShape = (floret: string, light: string, stem: string): IconLayer[] => [
  shape("M20 26H28L30 41C30 45 18 45 18 41Z", stem),
  shape(dots([[13, 23], [35, 23]], 8), floret),
  shape(dots([[18, 14], [30, 14]], 8.5), light),
  shape(circle(24, 22, 9), floret),
];

const root = (color: string, mark: string): IconLayer[] => [
  shape("M17 17C21 12 28 13 31 17C34 21 33 26 29 29L10 43C7 45 4 42 6 39Z", color),
  line("M17 26L21 29M13 33L17 36M24 20L27 23", mark, 2),
  shape("M29 18C27 11 30 6 34 4C36 9 35 14 32 18Z", LIGHT_GREEN),
  shape("M30 19C34 12 40 10 45 12C43 18 37 21 31 21Z", GREEN),
];

/** Round root with leaves on top and a thin tail: beet, radish, turnip. */
const roundRoot = (color: string, tip: string): IconLayer[] => [
  line("M24 17C22 11 18 7 13 6M24 17V5M24 17C26 11 30 7 35 6", GREEN, 3.4),
  shape("M24 16C35 16 39 23 37 30C35 37 27 39 24 46C21 39 13 37 11 30C9 23 13 16 24 16Z", color),
  shape("M15 35C18 38 22 40 24 46C26 40 30 38 33 35C28 37 20 37 15 35Z", tip),
];

const longSquash = (color: string, stripe: string): IconLayer[] => [
  shape("M36 6C42 8 43 14 40 18L20 39C15 44 7 43 5 38C4 34 6 31 9 28L30 8C32 6 34 5 36 6Z", color),
  line("M34 11L11 33M38 15L16 38", stripe, 2),
  line("M38 9L43 5", GREEN, 3.4),
];

const pumpkinShape = (color: string, dark: string): IconLayer[] => [
  shape(circle(13, 28, 9, 13) + circle(35, 28, 9, 13), dark),
  shape(circle(24, 28, 11, 15), color),
  line("M24 14C24 10 25 8 28 6", GREEN, 3.6),
];

const bulb = (color: string, ring: string): IconLayer[] => [
  shape("M24 6C25 13 41 18 41 30C41 39 33 43 24 43C15 43 7 39 7 30C7 18 23 13 24 6Z", color),
  line("M24 14C17 20 15 30 20 42M24 14C31 20 33 30 28 42", ring, 2),
  line("M20 45L22 43M24 46V43M28 45L26 43", STEM, 1.6),
];

const stalks = (body: string, tops: string): IconLayer[] => [
  line("M15 43V20M24 43V17M33 43V20", body, 6),
  shape(dots([[13, 14], [19, 11], [24, 8], [29, 11], [35, 14]], 5.4), tops),
];

const cutCubes = (color: string, dark: string, light: string): IconLayer[] => [
  shape("M7 19L25 11L42 18L24 27Z", light),
  shape("M7 19L24 27V43L7 34Z", color),
  shape("M42 18L24 27V43L42 33Z", dark),
];

export const ICONS = {
  apple: [
    shape("M24 14C31 9 41 14 40 26C39 37 32 44 28 44C26 44 25 43 24 43C23 43 22 44 20 44C16 44 9 37 8 26C7 14 17 9 24 14Z", "#CF6F62"),
    shape(circle(15.5, 22, 3, 4), "#E3998E"),
    shape("M25 10C27 4 33 3 37 4C35 10 30 12 25 10Z", LIGHT_GREEN),
    line("M24 15V8", STEM, 2.6),
  ],
  greenApple: [
    shape("M24 14C31 9 41 14 40 26C39 37 32 44 28 44C26 44 25 43 24 43C23 43 22 44 20 44C16 44 9 37 8 26C7 14 17 9 24 14Z", "#A9C46C"),
    shape(circle(15.5, 22, 3, 4), "#CBDD9C"),
    shape("M25 10C27 4 33 3 37 4C35 10 30 12 25 10Z", GREEN),
    line("M24 15V8", STEM, 2.6),
  ],
  avocado: [
    shape("M24 4C17 4 15 13 12 21C8 32 13 44 24 44C35 44 40 32 36 21C33 13 31 4 24 4Z", GREEN),
    shape("M24 9C20 9 18.5 16 16 23C13 32 17 40 24 40C31 40 35 32 32 23C29.5 16 28 9 24 9Z", "#DDE7B4"),
    shape(circle(24, 30, 6.5), "#9A6B4B"),
    shape(circle(22, 28, 1.8), "#BC9072"),
  ],
  banana: [
    shape("M33 5L38 5L38 11C43 26 32 42 14 43C9 43 7 41 7 39C7 37 9 36 12 35C24 32 32 23 33 11Z", "#E2C05C"),
    line("M35.5 12C36 25 28 36 13 39.5", "#C9A440", 2),
    line("M35.5 5V9", STEM, 4.4),
  ],
  blackberries: berryCluster("#7C6391", "#5E4A72", "#A893BA"),
  raspberries: berryCluster("#D07A86", "#B65F6E", "#E8AEB6"),
  blueberries: [
    shape(circle(16, 29, 11), "#5C73A6"),
    shape(circle(32, 30, 11), "#495F92"),
    shape(circle(25, 16, 11), "#7389B8"),
    shape("M25 11L26.5 14.500L30 15L27.5 17.500L28 21L25 19.200L22 21L22.5 17.500L20 15L23.5 14.500Z", "#3B4C78"),
    shape(circle(13, 27, 2), "#8FA2CB"),
    shape(circle(35, 28, 2), "#7D91BF"),
  ],
  cherries: [
    line("M15 28C17 18 23 10 32 6M33 30C34 20 33 12 32 6", GREEN, 2.4),
    shape(circle(14, 34, 9.5), "#B9525A"),
    shape(circle(34, 35, 9.5), "#A6444D"),
    shape(dots([[11, 31], [31, 32]], 2.2), "#DB959B"),
    shape("M32 7C35 2 41 3 44 6C41 10 36 11 32 7Z", LIGHT_GREEN),
  ],
  grapes: [
    line("M24 13V5", STEM, 2.6),
    shape("M25 8C28 3 35 3 39 6C36 11 30 12 25 8Z", LIGHT_GREEN),
    shape(dots([[13, 17], [35, 17], [18.5, 26], [29.5, 26], [24, 35]], 6.2), "#77608F"),
    shape(dots([[24, 17], [13, 26], [35, 26], [18.5, 34], [29.5, 34], [24, 42]], 5.4), "#8E78A8"),
    shape(dots([[22, 15], [11.5, 24], [17, 32]], 1.5), "#B9A8CC"),
  ],
  grapefruit: citrusHalf("#E3A05C", "#DE8678"),
  orange: roundFruit("#E3A05C", "#EFC08C"),
  clementine: roundPair("#E59B4F", "#D58A3F", "#F2C18F"),
  tangerine: roundPair("#DD8848", "#C97838", "#EDB285"),
  apricot: roundPair("#E9B072", "#DC9C5B", "#F5D2A8"),
  lemon: lemonShape("#E6CB62", "#F3E19B"),
  lime: lemonShape("#8FB25E", "#BBD38F"),
  peach: creasedFruit("#EDB48A", "#E29A78"),
  nectarine: creasedFruit("#DE8A66", "#C96D55"),
  plum: roundFruit("#75598A", "#A28AB4"),
  lychee: roundFruit("#D27F80", "#EBB3B2"),
  passionFruit: [
    shape(circle(24, 24, 19), "#75598A"),
    shape(circle(24, 24, 15.5), "#F0E6D2"),
    shape(circle(24, 24, 12.5), "#E2B454"),
    shape(dots([[20, 18], [28, 18], [17, 25], [31, 25], [24, 24], [21, 31], [28, 31]], 1.7, 2.2), "#4A4038"),
  ],
  pomegranate: [
    shape("M18 4L21 8L24 4L27 8L30 4L31 13H17Z", "#B65F5F"),
    shape(circle(24, 28, 17), "#C96A66"),
    shape("M24 15C33 17 35 27 32 36C27 41 21 41 16 36C13 27 15 17 24 15Z", "#F3DFCB"),
    shape(dots([[24, 21], [19, 25], [29, 25], [24, 28], [19, 32], [29, 32], [24, 35]], 2.7), "#B34B55"),
  ],
  fig: [
    shape("M25 5C27 12 39 19 39 31C39 40 32 44 24 44C16 44 9 40 9 31C9 19 21 12 23 5Z", "#75598A"),
    shape("M24 18C29 21 34 25 34 32C34 38 29 40 24 40C19 40 14 38 14 32C14 25 19 21 24 18Z", "#F0E6D2"),
    shape("M24 23C27 25 30 28 30 32C30 36 27 37 24 37C21 37 18 36 18 32C18 28 21 25 24 23Z", "#CC7B7C"),
    shape(dots([[22, 30], [26, 29], [24, 33], [21, 34], [27, 34]], 0.9), "#F0E6D2"),
  ],
  pear: [
    shape("M24 10C30 10 30 18 33 23C37 28 40 44 24 44C8 44 11 28 15 23C18 18 18 10 24 10Z", "#B3C46E"),
    shape(circle(17.5, 32, 2.8, 4.4), "#D3DE9E"),
    shape("M25 9C28 4 34 4 37 6C34 11 29 12 25 9Z", LIGHT_GREEN),
    line("M24 11C24 8 23 6 22 4", STEM, 2.6),
  ],
  pineapple: [
    shape("M24 18L14 11L20 11L15 3L22 7L24 1L26 7L33 3L28 11L34 11Z", GREEN),
    shape(circle(24, 31, 12.5, 15), "#DDB455"),
    line("M15 24L32 42M13 32L24 44M22 17L35 32M33 24L16 42M35 32L24 44M26 17L13 32", "#BC9333", 1.6),
  ],
  strawberries: [
    shape("M24 13C33 9 42 14 40 24C38 34 29 44 24 45C19 44 10 34 8 24C6 14 15 9 24 13Z", "#CF6F62"),
    shape(dots([[16, 21], [24, 20], [32, 21], [19, 28], [29, 28], [24, 34]], 1.2, 1.7), "#F2CFA5"),
    shape("M24 16L13 15L19 10L24 4L29 10L35 15Z", GREEN),
  ],
  watermelon: [
    shape("M3 18H45C45 31 36 41 24 41C12 41 3 31 3 18Z", GREEN),
    shape("M6.5 18H41.500C41 29 34 37.5 24 37.500C14 37.5 7 29 6.5 18Z", "#DCE8C8"),
    shape("M9 18H39C38.5 27.5 32.5 35 24 35C15.5 35 9.5 27.5 9 18Z", "#D87A70"),
    shape(dots([[17, 23], [24, 25], [31, 23], [21, 30], [27, 30]], 1.2, 1.8), "#4A4038"),
  ],
  melon: [
    shape(circle(24, 25, 18), "#B9C98B"),
    line("M24 7V43M24 7C13 15 13 35 24 43M24 7C35 15 35 35 24 43M7 20H41M7 31H41", "#93A966", 1.8),
    line("M24 8V4", STEM, 3),
  ],
  mango: [
    shape("M31 7C41 11 43 24 36 34C29 43 16 45 9 38C3 31 8 22 15 17C21 12 24 5 31 7Z", "#E5A85A"),
    shape("M31 7C41 11 43 24 36 34C29 43 16 45 9 38C22 39 34 26 31 7Z", "#D5836A"),
    shape(circle(17, 24, 3, 2.4), "#F2CB93"),
    line("M31 8L34 4", STEM, 2.6),
  ],
  kiwi: [
    shape(circle(24, 24, 19), "#9A7B5C"),
    shape(circle(24, 24, 16.5), "#A9C46C"),
    shape(circle(24, 24, 6, 5), "#F0F2D2"),
    shape(
      dots([[34.5, 24], [32.5, 30.2], [27.2, 34], [20.8, 34], [15.5, 30.2], [13.5, 24], [15.5, 17.8], [20.8, 14], [27.2, 14], [32.5, 17.8]], 1.4),
      "#3D4A33"
    ),
  ],
  coconut: [
    shape(circle(24, 24, 19), "#86654B"),
    shape(circle(24, 24, 15.5), "#F6F2E8"),
    shape(circle(24, 25, 10.5), "#E2DCCB"),
  ],
  driedFruit: [
    shape("M10 14C16 9 24 11 25 17C26 23 19 27 13 24C8 22 6 18 10 14Z", "#86597A"),
    shape("M30 18C37 15 43 20 42 26C41 32 33 34 28 30C24 27 24 21 30 18Z", "#A9744F"),
    shape("M14 29C21 26 28 30 28 36C28 42 20 45 14 42C8 39 8 32 14 29Z", "#C68B4E"),
    line("M12 18C15 15 18 16 20 18M31 24C34 21 37 23 38 25M14 36C17 33 21 34 23 37", "#F0E0CC", 1.8),
  ],
  fruitSalad: [
    shape(circle(16, 18, 7), "#CF6F62"),
    shape(circle(31, 17, 7.5), "#E3A05C"),
    shape(circle(24, 13, 6.5), "#A9C46C"),
    shape(dots([[21, 20], [37, 21]], 4), "#5C73A6"),
    shape("M5 22H43C43 34 35 42 24 42C13 42 5 34 5 22Z", "#7D93A6"),
  ],

  tomato: [
    shape("M24 13C34 8 43 16 42 27C41 38 33 43 24 43C15 43 7 38 6 27C5 16 14 8 24 13Z", "#CF6F62"),
    shape(circle(15, 23, 3.4), "#E3998E"),
    shape("M24 13L14 11L20 16L17 22L24 17L31 22L28 16L34 11Z", GREEN),
    line("M24 13V6", GREEN, 2.8),
  ],
  carrot: root("#E1935A", "#C2743D"),
  parsnip: root("#EADDB8", "#C9B684"),
  pepper: [
    shape("M24 14C31 10 41 13 41 23C41 33 36 43 30 43C27 43 26 41 24 41C22 41 21 43 18 43C12 43 7 33 7 23C7 13 17 10 24 14Z", "#D9B24F"),
    line("M19 19C17 25 17 32 20 38M29 19C31 25 31 32 28 38", "#BC9333", 2),
    shape("M16 14C18 10 30 10 32 14C29 17 19 17 16 14Z", GREEN),
    line("M24 12C24 8 25 6 28 4", GREEN, 3.4),
  ],
  chili: [
    shape("M33 12C38 14 39 20 36 26C31 36 19 43 6 42C16 38 23 30 25 20C26 14 29 11 33 12Z", "#CF6F62"),
    line("M34 13C34 9 36 6 40 5", GREEN, 3.4),
  ],
  mushrooms: [
    shape("M18 25H30L31.5 39C31.5 45 16.5 45 16.5 39Z", "#EBE0CF"),
    shape("M5 25C5 13 13 6 24 6C35 6 43 13 43 25C43 29 5 29 5 25Z", "#A98468"),
    shape(circle(16, 17, 3.2) + circle(28, 13, 3.8) + circle(35, 20, 2.4), "#CDB199"),
  ],
  broccoli: cauliflowerShape("#5F8A5C", "#7DA775", "#A9C28A"),
  cauliflower: [
    ...cauliflowerShape("#EFE8D6", "#F8F4E9", "#C9D7AC"),
    line("M9 30C12 38 17 42 22 44M39 30C36 38 31 42 26 44", "#8FB07C", 4),
  ],
  spinach: leaf("#5F8A5C", "#C3D9B6"),
  arugula: [
    shape("M24 3C28 5 30 9 29 12C35 11 38 15 36 19C33 20 30 20 29 21C35 21 38 26 35 30C32 32 27 32 24 35C21 32 16 32 13 30C10 26 13 21 19 21C18 20 15 20 12 19C10 15 13 11 19 12C18 9 20 5 24 3Z", "#6E9767"),
    line("M24 10V45", "#C3D9B6", 2.2),
  ],
  lettuce: frillyLeaf("#93B878", "#B4D097", "#E6F0D8"),
  kale: frillyLeaf("#4C7552", "#64906A", "#BBD5BB"),
  greens: frillyLeaf("#5F8A5C", "#7DA775", "#D3E4CB"),
  cabbage: cabbageHead("#A9C98F", "#86AC72", "#DDEBCF"),
  brusselsSprouts: [
    shape(circle(15, 18, 10), "#86AC72"),
    shape(circle(34, 21, 10), "#769E64"),
    shape(circle(23, 34, 10.5), "#94B97E"),
    line("M15 28C13 21 16 15 21 12M34 31C32 24 35 18 40 15M23 44C21 37 24 30 30 27M15 21L9 17M34 24L28 20M23 37L16 32", "#D3E4CB", 1.7),
  ],
  bokChoy: [
    shape(dots([[13, 14], [35, 14]], 9) + circle(24, 11, 9), "#5F8A5C"),
    shape("M9 20L18 18L22 40C22 45 15 45 14 40Z", "#EAF0DE"),
    shape("M39 20L30 18L26 40C26 45 33 45 34 40Z", "#EAF0DE"),
    shape("M20 16H28L29 38C29 45 19 45 19 38Z", "#F6F8EF"),
  ],
  watercress: sprig("#6E9767"),
  cilantro: sprig("#7DA775"),
  microgreens: [
    line("M12 44V24M24 44V18M36 44V24", "#A9C28A", 2.6),
    shape("M12 25C5 25 3 20 4 16C10 15 13 19 12 25ZM12 25C12 18 16 15 21 16C21 22 18 25 12 25Z", LIGHT_GREEN),
    shape("M24 19C17 19 14 13 15 8C22 7 25 12 24 19ZM24 19C24 11 28 7 34 8C34 15 31 19 24 19Z", GREEN),
    shape("M36 25C30 25 27 21 28 17C34 16 37 19 36 25ZM36 25C36 18 40 15 45 16C45 22 42 25 36 25Z", LIGHT_GREEN),
  ],
  corn: [
    shape(circle(24, 21, 9.5, 17), "#E2C05C"),
    line("M20 6V36M24 4V38M28 6V36M16 13H32M15 20H33M15 27H33", "#C9A440", 1.4),
    shape("M24 45C12 42 8 31 11 18C18 24 23 33 24 45Z", LIGHT_GREEN),
    shape("M24 45C36 42 40 31 37 18C30 24 25 33 24 45Z", GREEN),
  ],
  cucumber: [
    ...longSquash("#6E9767", "#8FB381"),
    shape(circle(34, 35, 9.5), "#6E9767"),
    shape(circle(34, 35, 7.6), "#DDE9C4"),
    shape(dots([[34, 31], [31, 35], [37, 35], [34, 39]], 1.1), "#A9C28A"),
  ],
  zucchini: longSquash("#5B8258", "#8FB381"),
  eggplant: [
    shape("M31 12C40 17 42 29 35 37C28 45 14 46 9 39C4 32 10 25 17 21C23 18 24 9 31 12Z", "#6F5A86"),
    shape(circle(16, 32, 2.6, 4), "#9A86AE"),
    shape("M23 14C25 8 32 6 38 9C42 13 41 19 38 22C35 18 30 18 27 19C27 16 25 15 23 14Z", GREEN),
    line("M36 10L40 5", GREEN, 3.4),
  ],
  greenBeans: [
    line("M8 36C16 38 32 28 38 9", "#6E9767", 6),
    line("M14 43C25 42 38 33 43 18", "#5F8A5C", 6),
    line("M38 9L40 4M43 18L45 13", STEM, 2),
  ],
  peas: pod("#6E9767", "#B4D097"),
  asparagus: [
    line("M15 44V18M24 44V14M33 44V18", "#8FB07C", 5.4),
    shape("M15 6C20 11 20 18 15 22C10 18 10 11 15 6Z", GREEN),
    shape("M24 2C29 7 29 14 24 18C19 14 19 7 24 2Z", LIGHT_GREEN),
    shape("M33 6C38 11 38 18 33 22C28 18 28 11 33 6Z", GREEN),
    line("M10 34H38", "#D9BE8C", 3),
  ],
  celery: stalks("#B4D097", "#6E9767"),
  fennel: [
    line("M18 24L12 6M24 22V4M30 24L36 6", "#A9C28A", 4),
    line("M12 10L7 7M12 10L16 5M36 10L41 7M36 10L32 5M24 9L20 5M24 9L28 5", LIGHT_GREEN, 2),
    shape("M24 20C36 20 41 28 38 36C36 42 30 44 24 44C18 44 12 42 10 36C7 28 12 20 24 20Z", "#EEF2E0"),
    line("M24 22V43M18 24C15 30 16 38 19 42M30 24C33 30 32 38 29 42", "#C3D3A8", 2),
  ],
  leek: [
    shape("M20 20L10 5L18 7L24 2L30 7L38 5L28 20Z", GREEN),
    shape("M19 17H29L28 30H20Z", "#B4D097"),
    shape("M20 29H28V40C28 44 20 44 20 40Z", "#F3F2E3"),
    line("M21 45L22 43M24 46V43M27 45L26 43", STEM, 1.6),
  ],
  scallion: [
    line("M18 26L14 5M24 26V3M30 26L34 5", "#6E9767", 3.6),
    line("M18 26L20 37M24 26V37M30 26L28 37", "#EAF0DE", 3.6),
    shape(dots([[19.5, 39], [24, 41], [28.5, 39]], 3.4), "#F6F4E8"),
    line("M14 31H34", "#D9BE8C", 3),
  ],
  onion: bulb("#D9B98C", "#BC9665"),
  garlic: bulb("#F3EEE0", "#D3C8AE"),
  potato: [
    shape("M14 12C22 5 36 8 41 18C45 28 38 40 26 41C15 42 5 36 6 26C6 20 9 16 14 12Z", "#D2B48C"),
    shape(dots([[17, 20], [29, 17], [24, 28], [34, 28], [15, 31]], 1.5), "#AF8F66"),
  ],
  sweetPotato: [
    shape("M5 33C9 22 20 10 34 9C41 8 45 13 42 20C38 31 24 40 12 40C7 40 3 38 5 33Z", "#C9805A"),
    line("M14 28L18 25M23 32L27 30M27 18L31 17M33 26L36 23", "#A8623F", 2),
  ],
  beet: roundRoot("#A0567A", "#83426A"),
  radish: roundRoot("#CF6F7C", "#F3E9E4"),
  turnip: roundRoot("#C9A3C4", "#F6F1E6"),
  artichoke: [
    line("M24 40V46", "#8FB07C", 5),
    shape("M24 4C35 11 41 22 39 31C37 39 30 42 24 42C18 42 11 39 9 31C7 22 13 11 24 4Z", "#769E72"),
    line("M24 8C20 14 20 20 24 24C28 20 28 14 24 8M15 17C12 23 14 28 19 31C22 27 20 21 15 17M33 17C36 23 34 28 29 31C26 27 28 21 33 17M24 27C20 32 21 37 24 41C27 37 28 32 24 27", "#B9D0AE", 1.8),
  ],
  pumpkin: pumpkinShape("#E3A05C", "#D0884A"),
  butternutSquash: [
    shape("M24 7C31 7 32 13 31 19C31 24 38 27 38 34C38 41 31 44 24 44C17 44 10 41 10 34C10 27 17 24 17 19C16 13 17 7 24 7Z", "#E6BE86"),
    shape(circle(24, 34, 6, 5.5), "#D9A265"),
    line("M24 8V3", STEM, 3.6),
  ],
  olive: [
    shape(circle(17, 27, 10, 12), "#8A9A5B"),
    shape(circle(17, 21, 3, 2.6), "#C9604F"),
    shape(circle(34, 32, 9, 11), "#768749"),
    shape(circle(34, 26.5, 2.8, 2.4), "#C9604F"),
    shape("M24 13C28 5 37 3 43 6C39 13 31 16 24 13Z", LIGHT_GREEN),
  ],
  beansprouts: [
    line("M13 14C10 24 18 30 14 43M27 11C22 21 32 29 26 43M39 16C34 25 41 33 36 43", "#EFEBDC", 4),
    line("M13 14C10 24 18 30 14 43M27 11C22 21 32 29 26 43M39 16C34 25 41 33 36 43", "#DAD4BD", 1),
    shape(dots([[13, 11], [28, 8], [39, 13]], 4.6, 3.8), "#C9C46F"),
  ],
  bambooShoots: [
    shape("M24 3C33 12 38 28 38 44H10C10 28 15 12 24 3Z", "#D9BE8C"),
    shape("M24 3C28 14 26 32 18 44H10C10 28 15 12 24 3Z", "#C3A36C"),
    line("M15 30C22 28 30 30 37 36M18 19C24 19 29 21 34 26", "#A98A55", 1.8),
  ],
  mixedVeg: [
    shape(circle(15, 17, 7.5), "#5F8A5C"),
    shape(circle(24, 12, 7), "#7DA775"),
    shape("M29 20L39 8C42 11 43 15 41 18L34 24Z", "#E1935A"),
    shape(circle(25, 20, 5), "#CF6F62"),
    shape("M5 22H43C43 34 35 42 24 42C13 42 5 34 5 22Z", "#7D93A6"),
  ],
  salsa: bowl("#CF6F62", "#8FB381"),

  hummus: [
    shape(circle(24, 22, 18, 8), "#EBE0CF"),
    shape(circle(24, 21, 14.5, 5.6), "#D9BE8C"),
    line("M15 21C18 17 29 17 32 20C33 23 24 24 23 21", "#B98F4F", 1.8),
    shape("M6 23C8 28 40 28 42 23C42 35 35 42 24 42C13 42 6 35 6 23Z", "#7D93A6"),
  ],
  chickpeas: [
    shape(circle(16, 18, 9.5), "#D9BE8C"),
    shape(circle(33, 20, 9.5), "#CDAE78"),
    shape(circle(24, 34, 9.5), "#E3CC9F"),
    line("M13 15C15 17 16 19 16 22M36 17C34 19 33 21 33 24M21 31C23 33 24 35 24 38", "#A98A55", 2),
  ],
  lentils: bowl("#A56F4E", "#C99373"),
  redLentils: bowl("#DB8A56", "#EEB486"),
  splitPeas: roundBeans("#D9C267", "#C6AE52", "#EFE0A0"),
  kidneyBeans: beans("#A5545A", "#8C434A", "#D29A9E"),
  blackBeans: beans("#4F4A52", "#3E3A41", "#8E8893"),
  pintoBeans: beans("#C39A78", "#AE8462", "#E6CDB6"),
  whiteBeans: beans("#EADFC8", "#DACCAE", "#FBF6EA"),
  limaBeans: beans("#CBD3A2", "#B8C28A", "#E8ECD0"),
  blackEyedPeas: [
    ...beans("#EADFC8", "#DACCAE", "#FBF6EA"),
    shape(dots([[19, 17], [30, 22], [21, 36]], 2.2), "#4F4A52"),
  ],
  bakedBeans: bowl("#CB7B4A", "#E5B27C"),
  edamame: pod("#8FB26B", "#C5DB9C"),
  favaBeans: pod("#7FA468", "#D5DFAE"),
  peanut: [
    shape("M17 5C25 3 30 9 28 16C27 20 29 22 33 25C41 30 40 42 31 44C22 45 17 39 18 32C18 28 16 26 13 22C8 16 9 7 17 5Z", "#D2AE7C"),
    line("M17 11L22 14M16 17L21 18M25 30L31 32M25 37L31 38", "#AF8B58", 2),
  ],
  tofu: cutCubes("#EFE8D6", "#DED4BB", "#F9F5EA"),

  toast: [
    shape("M12 7H36C44 7 46 17 40 21V38C40 41 38 43 35 43H13C10 43 8 41 8 38V21C2 17 4 7 12 7Z", "#A9764A"),
    shape("M13 11H35C40 11 41 17 36 19V37C36 38 35 39 34 39H14C13 39 12 38 12 37V19C7 17 8 11 13 11Z", "#D9B384"),
    shape(dots([[18, 17], [28, 15.5], [23, 23], [31, 25], [17, 30], [26, 33]], 1.5), "#A9764A"),
  ],
  oatmeal: bowl("#DCC39A", "#BF9F6E"),
  brownRice: bowl("#C7A67C", "#E6D0AE"),
  quinoa: bowl("#E4D3A8", "#B9705A"),
  chia: bowl("#77717C", "#4F4A52"),
  almonds: [
    shape("M15 7C24 11 28 21 23 29C20 33 13 33 9 29C4 22 7 12 15 7Z", "#B5794C"),
    shape("M35 15C43 21 45 32 39 39C35 43 28 42 25 37C22 29 27 19 35 15Z", "#9C6540"),
    line("M15 13C13 18 13 23 15 27M18 15C19 19 19 23 18 26M35 21C32 26 31 31 32 36M37 24C37 28 37 32 35 35", "#D9AE84", 1.6),
  ],
  eggs: [
    shape("M31 12C38 12 44 23 44 31C44 38 38 42 31 42C24 42 19 38 19 31C19 23 24 12 31 12Z", "#D9B08C"),
    shape("M18 7C26 7 32 19 32 28C32 36 26 41 18 41C10 41 4 36 4 28C4 19 10 7 18 7Z", "#F1E2CD"),
    shape(circle(18, 28, 7.5), "#E9B44C"),
    shape(circle(15.5, 25.5, 2), "#F6D68E"),
  ],
  chicken: [
    line("M29 30L39 40", "#F1E7D6", 5),
    shape(dots([[38, 43], [43, 38]], 3.6), "#F1E7D6"),
    shape("M8 9C16 2 29 6 33 16C36 24 35 31 32 33C29 36 21 36 14 32C4 27 1 16 8 9Z", "#BF8150"),
    line("M11 14C14 10 19 9 23 11", "#E0AE80", 2.6),
  ],
  fish: [
    shape("M33 24L45 13C43 20 43 28 45 35Z", "#C9766A"),
    shape("M3 24C10 12 27 10 37 24C27 38 10 36 3 24Z", "#DE9080"),
    line("M16 16C19 21 19 27 16 32M23 19C25 22 25 26 23 29M29 21C30 23 30 25 29 27", "#F0BFB2", 1.8),
    shape(circle(10, 22, 1.8), "#4F4A52"),
  ],
  beef: [
    shape("M9 13C17 4 34 5 41 15C47 25 42 38 31 41C22 43 19 36 13 33C3 29 2 20 9 13Z", "#F0DDD0"),
    shape("M12 16C19 8 32 9 38 17C42 25 38 35 30 37C24 38 21 32 15 29C7 26 7 21 12 16Z", "#B5605A"),
    shape(circle(20, 20, 4, 3.4), "#F0DDD0"),
    line("M28 17C32 20 33 24 31 29", "#D9948C", 2),
  ],
  yogurt: [
    shape(circle(24, 12, 16, 5), "#D5DEE2"),
    shape("M8 12C12 18 36 18 40 12L36 39C35 43 32 44 24 44C16 44 13 43 12 39Z", "#7D93A6"),
    shape(circle(24, 12, 13, 3.6), "#FBF8F1"),
    shape("M10.5 24H37.5L36 34H12Z", "#F4F0E6"),
  ],
  cottageCheese: bowl("#F7F2E6", "#E2D9C3"),
  branCereal: bowl("#A9764A", "#C99A6B"),
  sunflowerSeeds: bowl("#CFC6B4", "#77716A"),
  couscous: bowl("#EBD9A6", "#D9BE7C"),
  whiteRice: bowl("#F3EEE0", "#FFFDF6"),
  pasta: pastaBowl("#EBCB84", "#CFA655"),
  wholeWheatPasta: pastaBowl("#BF9160", "#99693F"),
  whiteToast: [
    shape("M12 7H36C44 7 46 17 40 21V38C40 41 38 43 35 43H13C10 43 8 41 8 38V21C2 17 4 7 12 7Z", "#D9A56C"),
    shape("M13 11H35C40 11 41 17 36 19V37C36 38 35 39 34 39H14C13 39 12 38 12 37V19C7 17 8 11 13 11Z", "#F8EEDB"),
  ],
  pistachios: [
    shape(circle(16, 19, 11, 9), "#E3CFA8"),
    shape(circle(17, 19, 7.5, 4.6), "#8FB26B"),
    shape(circle(31, 33, 12, 9.5), "#D6BE92"),
    shape(circle(32, 33, 8.2, 4.8), "#7FA35D"),
  ],
  popcorn: [
    shape(dots([[14, 17], [22, 11], [31, 12], [36, 18], [25, 18]], 6.4), "#F6E7BE"),
    shape(dots([[16, 15], [27, 11], [33, 17], [23, 18]], 2.2), "#E5C878"),
    shape("M9 20H39L35 44H13Z", "#F8F1E4"),
    shape("M9 20H15L18 44H13ZM21 20H27L26 44H22ZM33 20H39L35 44H30Z", "#CF6F62"),
  ],
  pork: [
    shape("M10 12C19 4 36 7 41 18C45 29 37 41 25 41C13 41 4 33 4 24C4 19 6 15 10 12Z", "#F5E6DC"),
    shape("M13 16C20 9 33 11 37 20C40 28 34 37 25 37C15 37 8 31 8 24C8 21 10 18 13 16Z", "#E3A39A"),
    line("M15 26C19 21 25 28 30 21", "#F5E6DC", 2.4),
  ],
  deliMeat: [
    shape(circle(18, 17, 13.5), "#C9807A"),
    shape(circle(18, 17, 11.5), "#EDB5AC"),
    shape(circle(31, 21, 13.5), "#C9807A"),
    shape(circle(31, 21, 11.5), "#EDB5AC"),
    shape(circle(22, 31, 13.5), "#C9807A"),
    shape(circle(22, 31, 11.5), "#F2C4BB"),
    shape(dots([[17, 28], [26, 27], [22, 36]], 1.6), "#F9E4DE"),
  ],
  cannedTuna: [
    shape("M5 18V34C5 39 13 42 24 42C35 42 43 39 43 34V18Z", "#7D93A6"),
    shape("M5 23V31C5 36 13 39 24 39C35 39 43 36 43 31V23C43 28 35 31 24 31C13 31 5 28 5 23Z", "#F1E7D6"),
    shape(circle(24, 18, 19, 7.5), "#D5DEE2"),
    shape(circle(24, 18, 15.5, 5.4), "#E2B8A0"),
    line("M15 18C18 16 21 20 24 18C27 16 30 20 33 18", "#C9907A", 1.8),
  ],
  shrimp: [
    line("M37 13C27 7 11 13 11 26C11 36 20 40 28 37", "#E59A84", 10),
    line("M22 9L25 17M12 16L19 21M8 28L17 27M16 38L20 31", "#F6D3C6", 2),
    shape("M27 32L40 29C38 34 38 38 41 43C35 44 29 42 26 40Z", "#CF6F62"),
    line("M38 11C42 8 43 6 44 3M38 13C42 13 44 12 46 10", "#CF6F62", 1.6),
    shape(circle(35, 12.5, 1.6), "#4F4A52"),
  ],
  cheese: [
    shape("M4 25L31 9C39 11 44 17 44 25Z", "#F0D080"),
    shape("M4 25H44V39H4Z", "#E3B955"),
    shape(circle(14, 32, 3.2) + circle(28, 31, 2.4) + circle(36, 35, 2.8), "#C99B3B"),
  ],
  milk: [
    shape("M11 5H37L34 43H14Z", "#D5DEE2"),
    shape("M12.8 14H35.2L33 40.5H15Z", "#FDFBF5"),
  ],
  peanutButter: [
    shape("M10 15H38C40 17 41 19 41 22V38C41 42 39 44 35 44H13C9 44 7 42 7 38V22C7 19 8 17 10 15Z", "#C68F55"),
    shape("M7 24H41V36H7Z", "#F8F1E4"),
    shape("M10 6H38V14H10Z", "#CF6F62"),
    line("M15 30H33", "#C68F55", 3),
  ],
  tortilla: [
    shape(circle(24, 24, 20), "#DDBB85"),
    shape(circle(24, 24, 17.5), "#F1DDB6"),
    shape(dots([[17, 17], [30, 15], [24, 25], [14, 28], [33, 29], [22, 35]], 2.2, 1.7), "#CFA66B"),
  ],
  tortillaChips: [
    shape("M29 5C31 3 33 4 34 6L45 27C46 30 44 32 41 31L18 25C15 24 15 21 17 19Z", "#D3A052"),
    shape("M16 14C18 12 20 12 21 15L33 39C34 42 32 44 29 43L5 38C2 37 2 34 4 32Z", "#EBC577"),
    shape(dots([[17, 22], [14, 31], [22, 30], [26, 38], [33, 13], [37, 23]], 1.5), "#B98440"),
  ],
  grits: bowl("#F0D383", "#E3BC5C"),
  arepa: [
    shape("M4 24V29C4 37 13 42 24 42C35 42 44 37 44 29V24Z", "#CF9F57"),
    shape(circle(24, 22, 20, 14), "#F2DFB0"),
    line("M14 17C17 15 20 15 23 16M27 25C30 27 33 27 36 25M13 26C15 28 18 28 20 27", "#C08D47", 2.4),
  ],
  pancakes: [
    shape("M5 31V35C5 40 13 43 24 43C35 43 43 40 43 35V31Z", "#B97F3E"),
    shape(circle(24, 31, 19, 8), "#E3B873"),
    shape("M6 23V27C6 32 14 35 24 35C34 35 42 32 42 27V23Z", "#B97F3E"),
    shape(circle(24, 23, 18, 8), "#E3B873"),
    shape("M7 15V19C7 24 14 27 24 27C34 27 41 24 41 19V15Z", "#B97F3E"),
    shape(circle(24, 15, 17, 8), "#DDA95C"),
    shape("M18 13L25 10L31 13V16L24 19L18 16Z", "#F8E6A0"),
  ],
  crackers: [
    shape("M17 6H43V32H17Z", "#CFA66B"),
    shape("M5 16H31V42H5Z", "#EBCB94"),
    shape(dots([[11, 22], [18, 22], [25, 22], [11, 29], [18, 29], [25, 29], [11, 36], [18, 36], [25, 36]], 1.3), "#B98F4F"),
  ],
} satisfies Record<string, IconLayer[]>;

export type IconName = keyof typeof ICONS;

/** Icon for each food, by lower-case name. */
const ICON_BY_FOOD: Record<string, IconName> = {
  apple: "apple",
  apricot: "apricot",
  avocado: "avocado",
  banana: "banana",
  blackberries: "blackberries",
  blueberries: "blueberries",
  cherries: "cherries",
  clementine: "clementine",
  coconut: "coconut",
  "dried fruit": "driedFruit",
  fig: "fig",
  "fruit salad": "fruitSalad",
  grapefruit: "grapefruit",
  grapes: "grapes",
  kiwi: "kiwi",
  lemon: "lemon",
  lime: "lime",
  lychee: "lychee",
  mango: "mango",
  melon: "melon",
  nectarine: "nectarine",
  orange: "orange",
  "passion fruit": "passionFruit",
  peach: "peach",
  pear: "pear",
  pineapple: "pineapple",
  plum: "plum",
  pomegranate: "pomegranate",
  raspberries: "raspberries",
  strawberries: "strawberries",
  tangerine: "tangerine",
  watermelon: "watermelon",

  artichoke: "artichoke",
  arugula: "arugula",
  asparagus: "asparagus",
  "bamboo shoots": "bambooShoots",
  beansprouts: "beansprouts",
  beet: "beet",
  "bok choy": "bokChoy",
  broccoli: "broccoli",
  "brussels sprouts": "brusselsSprouts",
  "butternut squash": "butternutSquash",
  cabbage: "cabbage",
  carrot: "carrot",
  cauliflower: "cauliflower",
  celery: "celery",
  cilantro: "cilantro",
  corn: "corn",
  cucumber: "cucumber",
  eggplant: "eggplant",
  fennel: "fennel",
  "green beans": "greenBeans",
  greens: "greens",
  kale: "kale",
  leek: "leek",
  lettuce: "lettuce",
  microgreens: "microgreens",
  "mixed veges": "mixedVeg",
  mushrooms: "mushrooms",
  olive: "olive",
  onion: "onion",
  parsnip: "parsnip",
  peas: "peas",
  pepper: "pepper",
  pumpkin: "pumpkin",
  radish: "radish",
  salsa: "salsa",
  scallion: "scallion",
  spinach: "spinach",
  "sweet potato": "sweetPotato",
  tomato: "tomato",
  turnip: "turnip",
  watercress: "watercress",
  zucchini: "zucchini",

  "baked beans": "bakedBeans",
  "black beans": "blackBeans",
  "black-eyed peas": "blackEyedPeas",
  "cannellini beans": "whiteBeans",
  chickpeas: "chickpeas",
  edamame: "edamame",
  "fava beans": "favaBeans",
  hummus: "hummus",
  lentils: "lentils",
  "lima beans": "limaBeans",
  "navy beans": "whiteBeans",
  "pinto beans": "pintoBeans",
  "red kidney beans": "kidneyBeans",
  "red lentils": "redLentils",
  "split peas": "splitPeas",
  tofu: "tofu",

  "wholegrain toast": "toast",
  oatmeal: "oatmeal",
  "brown rice": "brownRice",
  quinoa: "quinoa",
  "chia seeds": "chia",
  almonds: "almonds",
  eggs: "eggs",
  chicken: "chicken",
  fish: "fish",
  beef: "beef",
  "greek yogurt": "yogurt",
  "cottage cheese": "cottageCheese",
  "bran cereal": "branCereal",
  "whole wheat pasta": "wholeWheatPasta",
  potato: "potato",
  pistachios: "pistachios",
  "sunflower seeds": "sunflowerSeeds",
  popcorn: "popcorn",
  pork: "pork",
  "pork chop": "pork",
  "pulled pork": "pork",
  "pork sausage": "pork",
  "sausage patties": "pork",
  bacon: "pork",
  ham: "pork",
  "deli meat": "deliMeat",
  "deli turkey": "deliMeat",
  "deli chicken": "deliMeat",
  "deli ham": "deliMeat",
  "deli roast beef": "deliMeat",
  salami: "deliMeat",
  "canned tuna": "cannedTuna",
  shrimp: "shrimp",
  cheese: "cheese",
  milk: "milk",
  "peanut butter": "peanutButter",
  pasta: "pasta",
  couscous: "couscous",
  "white rice": "whiteRice",
  "white toast": "whiteToast",
  "flour tortilla": "tortilla",
  "tortilla chips": "tortillaChips",
  "grits/polenta": "grits",
  arepa: "arepa",
  pancakes: "pancakes",
  crackers: "crackers",
};

/** Icon for each emoji in the "add a food" picker, used for foods not named above. */
const ICON_BY_EMOJI: Record<string, IconName> = {
  "🍎": "apple",
  "🍏": "greenApple",
  "🍐": "pear",
  "🍊": "orange",
  "🍋": "lemon",
  "🍌": "banana",
  "🍉": "watermelon",
  "🍇": "grapes",
  "🍓": "strawberries",
  "🫐": "blueberries",
  "🍒": "cherries",
  "🍑": "peach",
  "🥭": "mango",
  "🍍": "pineapple",
  "🥝": "kiwi",
  "🥥": "coconut",
  "🍈": "melon",
  "🥑": "avocado",
  "🫒": "olive",
  "🥕": "carrot",
  "🌽": "corn",
  "🥦": "broccoli",
  "🥬": "greens",
  "🥒": "cucumber",
  "🫑": "pepper",
  "🌶️": "chili",
  "🧅": "onion",
  "🧄": "garlic",
  "🥔": "potato",
  "🍠": "sweetPotato",
  "🍆": "eggplant",
  "🍄": "mushrooms",
  "🍅": "tomato",
  "🌿": "watercress",
  "🥗": "mixedVeg",
  "🫘": "pintoBeans",
  "🫛": "peas",
  "🥜": "peanut",
  "🧈": "tofu",
  "🍞": "toast",
  "🥣": "oatmeal",
  "🍚": "brownRice",
  "🌰": "almonds",
  "🥚": "eggs",
  "🍗": "chicken",
  "🐟": "fish",
  "🥩": "beef",
  "🥛": "milk",
  "🍝": "pasta",
  "🍿": "popcorn",
  "🥫": "cannedTuna",
  "🦐": "shrimp",
  "🧀": "cheese",
  "🫓": "tortilla",
  "🍘": "crackers",
};

/** Finds a drawing by food name first, then by emoji. */
export function getFoodIcon(emoji: string, name?: string): IconLayer[] | null {
  const key =
    (name && ICON_BY_FOOD[name.trim().toLowerCase()]) || ICON_BY_EMOJI[emoji];
  return key ? ICONS[key] : null;
}
