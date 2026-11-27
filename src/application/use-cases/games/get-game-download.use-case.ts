import { NotFoundException, ServiceUnavailableException } from "@nestjs/common";
import type {
	GetGameDownloadInput,
	GetGameDownloadOutput,
	GetGameDownloadPort,
} from "../../ports/in/get-game-download.port";
import type { GameCatalogRepository } from "../../ports/out/game-catalog.repository";
import type { GameStorageRepository } from "../../ports/out/game-storage.repository";

export class GetGameDownloadUseCase implements GetGameDownloadPort {
	constructor(
		private readonly catalog: GameCatalogRepository,
		private readonly storage: GameStorageRepository,
	) {}

	async getDownload(
		input: GetGameDownloadInput,
	): Promise<GetGameDownloadOutput> {
		const game = await this.catalog.findBySlug(input.slug);
		if (!game) {
			throw new NotFoundException;
		}

		const download = await this.storage
			.createDownloadLink(game.storageKey)
			.catch((error: unknown) => {
				throw new ServiceUnavailableException(
					"Download temporariamente indisponível.",
					{ cause: error },
				);
			});
		if (!download) {
			throw new NotFoundException(
				`Pacote do jogo "${input.slug}" não encontrado.`,
			);
		}
		
		return { url: download.url, expiresIn: download.expiresIn };
	}
}
