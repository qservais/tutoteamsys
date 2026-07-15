import type { Tutorial } from "@/types/content";
import type { Category, Collection, Platform } from "@/types/taxonomy";

export type TutorialFilters = {
  query?: string;
  platformSlug?: string;
  categorySlug?: string;
  collectionSlug?: string;
  difficulty?: string;
  language?: string;
};

/**
 * Interface d'accès aux données de tutoriels — indépendante de la source.
 * Voir docs/architecture.md ("Couche de données : pattern adapter").
 * L'implémentation active est l'adapter "seed" (src/content/seed) ; un
 * adapter Supabase pourra l'implémenter à l'identique en Phase C.
 */
export interface TutorialRepository {
  listTutorials(filters?: TutorialFilters): Promise<Tutorial[]>;
  getTutorialBySlug(slug: string): Promise<Tutorial | null>;
  listPlatforms(): Promise<Platform[]>;
  listCategories(): Promise<Category[]>;
  listCollections(): Promise<Collection[]>;
}
