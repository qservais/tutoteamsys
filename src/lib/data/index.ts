import { seedTutorialRepository } from "./seed-tutorial-repository";

export type { TutorialFilters, TutorialRepository } from "./tutorial-repository";

/**
 * Adapter actif de cette itération. Basculer vers un adapter Supabase
 * (Phase C) se fait ici, sans changer les composants qui consomment
 * `tutorialRepository`. Voir docs/architecture.md.
 */
export const tutorialRepository = seedTutorialRepository;
