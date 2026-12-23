export interface EmojiMetadata {
  emoji: string;
  defaultColorGroup: string;
}

export const FOOD_EMOJIS: EmojiMetadata[] = [
  // Fruits
  { emoji: "🍎", defaultColorGroup: "red" },
  { emoji: "🍏", defaultColorGroup: "green" },
  { emoji: "🍐", defaultColorGroup: "green" },
  { emoji: "🍊", defaultColorGroup: "orange" },
  { emoji: "🍋", defaultColorGroup: "yellow" },
  { emoji: "🍌", defaultColorGroup: "yellow" },
  { emoji: "🍉", defaultColorGroup: "red" },
  { emoji: "🍇", defaultColorGroup: "purple" },
  { emoji: "🍓", defaultColorGroup: "red" },
  { emoji: "🫐", defaultColorGroup: "blue" },
  { emoji: "🍒", defaultColorGroup: "red" },
  { emoji: "🍑", defaultColorGroup: "orange" },
  { emoji: "🥭", defaultColorGroup: "orange" },
  { emoji: "🍍", defaultColorGroup: "yellow" },
  { emoji: "🥝", defaultColorGroup: "green" },
  { emoji: "🥥", defaultColorGroup: "white" },
  { emoji: "🍈", defaultColorGroup: "green" },
  { emoji: "🥑", defaultColorGroup: "green" },
  { emoji: "🫒", defaultColorGroup: "green" },

  // Vegetables
  { emoji: "🥕", defaultColorGroup: "orange" },
  { emoji: "🌽", defaultColorGroup: "yellow" },
  { emoji: "🥦", defaultColorGroup: "green" },
  { emoji: "🥬", defaultColorGroup: "green" },
  { emoji: "🥒", defaultColorGroup: "green" },
  { emoji: "🫑", defaultColorGroup: "green" },
  { emoji: "🌶️", defaultColorGroup: "red" },
  { emoji: "🧅", defaultColorGroup: "white" },
  { emoji: "🧄", defaultColorGroup: "white" },
  { emoji: "🥔", defaultColorGroup: "white" },
  { emoji: "🍠", defaultColorGroup: "orange" },
  { emoji: "🍆", defaultColorGroup: "purple" },
  { emoji: "🍄", defaultColorGroup: "brown" },
  { emoji: "🍅", defaultColorGroup: "red" },
  { emoji: "🌿", defaultColorGroup: "green" },
  { emoji: "🥗", defaultColorGroup: "green" },

  // Legumes
  { emoji: "🫘", defaultColorGroup: "brown" },
  { emoji: "🫛", defaultColorGroup: "green" },
  { emoji: "🥜", defaultColorGroup: "brown" },
  { emoji: "🧈", defaultColorGroup: "white" },

  // Other foods
  { emoji: "🍞", defaultColorGroup: "brown" },
  { emoji: "🥣", defaultColorGroup: "brown" },
  { emoji: "🍚", defaultColorGroup: "white" },
  { emoji: "🌰", defaultColorGroup: "brown" },
  { emoji: "🥚", defaultColorGroup: "white" },
  { emoji: "🍗", defaultColorGroup: "brown" },
  { emoji: "🥩", defaultColorGroup: "red" },
  { emoji: "🐟", defaultColorGroup: "blue" },
  { emoji: "🥛", defaultColorGroup: "white" },
  { emoji: "🧀", defaultColorGroup: "yellow" },
  { emoji: "🦐", defaultColorGroup: "red" },
  { emoji: "🥫", defaultColorGroup: "red" },
  { emoji: "🍝", defaultColorGroup: "yellow" },
  { emoji: "🫓", defaultColorGroup: "white" },
  { emoji: "🍘", defaultColorGroup: "brown" },
  { emoji: "🍿", defaultColorGroup: "white" },

  // Generic shapes (for when no emoji matches)
  { emoji: "🔴", defaultColorGroup: "red" },
  { emoji: "🟠", defaultColorGroup: "orange" },
  { emoji: "🟡", defaultColorGroup: "yellow" },
  { emoji: "🟢", defaultColorGroup: "green" },
  { emoji: "🔵", defaultColorGroup: "blue" },
  { emoji: "🟣", defaultColorGroup: "purple" },
  { emoji: "🟤", defaultColorGroup: "brown" },
  { emoji: "⚪", defaultColorGroup: "white" },
  { emoji: "🟥", defaultColorGroup: "red" },
  { emoji: "🟧", defaultColorGroup: "orange" },
  { emoji: "🟨", defaultColorGroup: "yellow" },
  { emoji: "🟩", defaultColorGroup: "green" },
  { emoji: "🟦", defaultColorGroup: "blue" },
  { emoji: "🟪", defaultColorGroup: "purple" },
  { emoji: "🔶", defaultColorGroup: "orange" },
  { emoji: "🔷", defaultColorGroup: "blue" },
  { emoji: "💚", defaultColorGroup: "green" },
  { emoji: "❤️", defaultColorGroup: "red" },
  { emoji: "💛", defaultColorGroup: "yellow" },
  { emoji: "🩷", defaultColorGroup: "purple" },
];

export const COLOR_GROUPS = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "brown",
  "white",
] as const;

export type ColorGroup = (typeof COLOR_GROUPS)[number];

const emojiMap = new Map(FOOD_EMOJIS.map((e) => [e.emoji, e]));

export function getEmojiMetadata(emoji: string): EmojiMetadata {
  return (
    emojiMap.get(emoji) ?? {
      emoji,
      defaultColorGroup: "green",
    }
  );
}
