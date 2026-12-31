import type { Post } from '~/types';

/** Posts or events that share a translationGroup, keyed by that group. */
export const groupTranslations = (items: Post[]): Map<string, Post[]> => {
  const groups = new Map<string, Post[]>();
  for (const item of items) {
    if (!item.translationGroup) continue;
    groups.set(item.translationGroup, [...(groups.get(item.translationGroup) ?? []), item]);
  }
  return groups;
};

/** The item itself first, then the rest of its group. */
export const withTranslations = (item: Post, groups: Map<string, Post[]>): Post[] => {
  const group = item.translationGroup ? (groups.get(item.translationGroup) ?? []) : [];
  return [item, ...group.filter((other) => other.id !== item.id)];
};
