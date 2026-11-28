import { Module } from "@nestjs/common";
import { GamesController } from "../../adapters/in/http/controllers/games.controller";
import { JsonGameCatalogRepository } from "../../adapters/out/repository/json-game-catalog.repository";
import { S3GameStorageRepository } from "../../adapters/out/repository/s3-game.storage.repository";
import { GET_GAME_DETAILS } from "../../application/ports/in/get-game-details.port";
import { GET_GAME_DOWNLOAD } from "../../application/ports/in/get-game-download.port";
import { LIST_GAMES } from "../../application/ports/in/list-games.port";
import {
	GAME_CATALOG_REPOSITORY,
	type GameCatalogRepository,
} from "../../application/ports/out/game-catalog.repository";
import {
	GAME_STORAGE_REPOSITORY,
	type GameStorageRepository,
} from "../../application/ports/out/game-storage.repository";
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
			provide: GAME_STORAGE_REPOSITORY,
			useFactory: () => new S3GameStorageRepository(),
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
			inject: [GAME_CATALOG_REPOSITORY, GAME_STORAGE_REPOSITORY],
			useFactory: (catalog: GameCatalogRepository, storage: GameStorageRepository) =>
				new GetGameDownloadUseCase(catalog, storage),
		},
	],
})
export class GamesModule {}
