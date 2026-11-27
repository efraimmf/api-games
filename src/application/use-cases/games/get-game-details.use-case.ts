import { NotFoundException } from "@nestjs/common";
import type {
	GetGameDetailsInput,
	GetGameDetailsOutput,
	GetGameDetailsPort,
} from "../../ports/in/get-game-details.port";
import type { GameCatalogRepository } from "../../ports/out/game-catalog.repository";

export class GetGameDetailsUseCase implements GetGameDetailsPort {
	constructor(private readonly catalog: GameCatalogRepository) {}

	async getDetails(input: GetGameDetailsInput): Promise<GetGameDetailsOutput> {
		const game = await this.catalog.findBySlug(input.slug);
		if (!game) {
			throw new NotFoundException();
		}
		return { slug: game.slug, name: game.name, version: game.version };
	}
}
