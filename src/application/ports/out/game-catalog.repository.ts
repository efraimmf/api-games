import type { Game } from "../../../domain/game";

export const GAME_CATALOG_REPOSITORY = Symbol("GAME_CATALOG_REPOSITORY");

export interface GameCatalogRepository {
	list(): Promise<Game[]>;
	findBySlug(slug: string): Promise<Game | null>;
}
