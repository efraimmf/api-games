import { Module } from "@nestjs/common";
import { GamesController } from "../../adapters/in/http/controllers/games.controller";
import { JsonGameCatalogRepository } from "../../adapters/out/persistence/json-game-catalog.repository";
import { S3GameStorage } from "../../adapters/out/storage/s3-game.storage";
import { GET_GAME_DETAILS } from "../../application/ports/in/get-game-details.port";
import { GET_GAME_DOWNLOAD } from "../../application/ports/in/get-game-download.port";
import { LIST_GAMES } from "../../application/ports/in/list-games.port";
import {
	GAME_CATALOG_REPOSITORY,
	type GameCatalogRepository,
} from "../../application/ports/out/game-catalog.repository";
import {
	GAME_STORAGE,
	type GameStorage,
} from "../../application/ports/out/game-storage";
import { GetGameDetailsUseCase } from "../../application/use-cases/games/get-game-details.use-case";
import { GetGameDownloadUseCase } from "../../application/use-cases/games/get-game-download.use-case";
import { ListGamesUseCase } from "../../application/use-cases/games/list-games.use-case";

@Module({
	controllers: [GamesController],
	providers: [
		{
			provide: GAME_CATALOG_REPOSITORY,
			useFactory: () => new JsonGameCatalogRepository(),
		},
		{
			provide: GAME_STORAGE,
			useFactory: () => new S3GameStorage(),
		},
		{
			provide: LIST_GAMES,
			inject: [GAME_CATALOG_REPOSITORY],
			useFactory: (catalog: GameCatalogRepository) =>
				new ListGamesUseCase(catalog),
		},
		{
			provide: GET_GAME_DETAILS,
			inject: [GAME_CATALOG_REPOSITORY],
			useFactory: (catalog: GameCatalogRepository) =>
				new GetGameDetailsUseCase(catalog),
		},
		{
			provide: GET_GAME_DOWNLOAD,
			inject: [GAME_CATALOG_REPOSITORY, GAME_STORAGE],
			useFactory: (catalog: GameCatalogRepository, storage: GameStorage) =>
				new GetGameDownloadUseCase(catalog, storage),
		},
	],
})
export class GamesModule {}
