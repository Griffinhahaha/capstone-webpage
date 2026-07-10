// Aggregates the four progress updates and re-exports shared types.
export * from "./types";

import type { Update } from "./types";
import { progress1 } from "./updates/p1";
import { progress2 } from "./updates/p2";
import { progress3 } from "./updates/p3";
import { progress4 } from "./updates/p4";

export const updates: Update[] = [progress1, progress2, progress3, progress4];

export function getUpdate(slug: string): Update | undefined {
  return updates.find((u) => u.slug === slug);
}
