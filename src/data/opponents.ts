export const opponents = ["cpu", "player"] as const;

export type Opponent = (typeof opponents)[number];
