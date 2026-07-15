import { categories, collections, platforms, seedTutorials } from "@/content/seed";
import type { Tutorial } from "@/types/content";

import type { TutorialFilters, TutorialRepository } from "./tutorial-repository";

function matchesFilters(tutorial: Tutorial, filters?: TutorialFilters): boolean {
  if (!filters) return true;

  if (filters.platformSlug) {
    const platform = platforms.find((p) => p.slug === filters.platformSlug);
    if (!platform || !tutorial.metadata.platformIds.includes(platform.id)) return false;
  }

  if (filters.categorySlug) {
    const category = categories.find((c) => c.slug === filters.categorySlug);
    if (!category || !tutorial.metadata.categoryIds.includes(category.id)) return false;
  }

  if (filters.collectionSlug) {
    const collection = collections.find((c) => c.slug === filters.collectionSlug);
    if (!collection || !tutorial.metadata.collectionIds.includes(collection.id)) return false;
  }

  if (filters.difficulty && tutorial.metadata.difficulty !== filters.difficulty) return false;
  if (filters.language && tutorial.metadata.language !== filters.language) return false;

  if (filters.query) {
    const haystack = buildSearchHaystack(tutorial);
    const needle = filters.query.trim().toLowerCase();
    if (needle && !haystack.includes(needle)) return false;
  }

  return true;
}

function buildSearchHaystack(tutorial: Tutorial): string {
  const parts: string[] = [
    tutorial.metadata.title,
    tutorial.metadata.summary,
    ...tutorial.metadata.tags,
    ...tutorial.metadata.learningObjectives,
    ...tutorial.metadata.prerequisites,
  ];

  for (const step of tutorial.steps) {
    parts.push(step.title, step.objective, step.quickSummary);
    for (const block of step.blocks) {
      if ("content" in block && typeof block.content === "string") parts.push(block.content);
      if (block.type === "common-mistake") parts.push(block.content);
    }
  }

  return parts.join(" \n ").toLowerCase();
}

export const seedTutorialRepository: TutorialRepository = {
  async listTutorials(filters) {
    return seedTutorials.filter((tutorial) => matchesFilters(tutorial, filters));
  },
  async getTutorialBySlug(slug) {
    return seedTutorials.find((tutorial) => tutorial.metadata.slug === slug) ?? null;
  },
  async listPlatforms() {
    return platforms;
  },
  async listCategories() {
    return categories;
  },
  async listCollections() {
    return collections;
  },
};
