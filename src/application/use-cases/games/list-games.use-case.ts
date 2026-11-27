import { BadRequestException } from "@nestjs/common";
import type {
	ListGamesOutput,
	ListGamesPort,
} from "../../ports/in/list-games.port";
import type { GameCatalogRepository } from "../../ports/out/game-catalog.repository";

export class ListGamesUseCase implements ListGamesPort {
	constructor(private readonly catalog: GameCatalogRepository) {}

	async list(): Promise<ListGamesOutput[]> {
		const games = await this.catalog.list();
		const gameMap = games.map((game) => {
			return { slug: game.slug, name: game.name, version: game.version };
		});

		return gameMap;
	}
}
