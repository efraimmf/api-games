import { Controller, Get, Header, Inject, Param } from "@nestjs/common";
import {
	ApiNotFoundResponse,
	ApiOkResponse,
	ApiOperation,
	ApiParam,
	ApiServiceUnavailableResponse,
	ApiTags,
} from "@nestjs/swagger";
import {
	GET_GAME_DETAILS,
	type GetGameDetailsPort,
} from "../../../../application/ports/in/get-game-details.port";
import {
	GET_GAME_DOWNLOAD,
	type GetGameDownloadPort,
} from "../../../../application/ports/in/get-game-download.port";
import {
	LIST_GAMES,
	type ListGamesPort,
} from "../../../../application/ports/in/list-games.port";
import { GameDownloadResponseDto } from "../dtos/game/game-download-response.dto";
import { GameResponseDto } from "../dtos/game/game-response.dto";

@ApiTags("Jogos")
@Controller("games")
export class GamesController {
	constructor(
		@Inject(LIST_GAMES) private readonly listGames: ListGamesPort,
		@Inject(GET_GAME_DETAILS)
		private readonly getGameDetails: GetGameDetailsPort,
		@Inject(GET_GAME_DOWNLOAD)
		private readonly getGameDownload: GetGameDownloadPort,
	) {}

	@Get()
	@ApiOperation({ summary: "Lista os jogos do catálogo" })
	@ApiOkResponse({ type: GameResponseDto, isArray: true })
	list(): Promise<GameResponseDto[]> {
		return this.listGames.list();
	}

	@Get(":slug")
	@ApiOperation({ summary: "Consulta um jogo pelo slug" })
	@ApiParam({ name: "slug", example: "arrastar-formas" })
	@ApiOkResponse({ type: GameResponseDto })
	@ApiNotFoundResponse({ description: "Jogo não encontrado no catálogo." })
	getDetails(@Param("slug") slug: string): Promise<GameResponseDto> {
		return this.getGameDetails.getDetails({ slug });
	}

	@Get(":slug/download")
	@Header("Cache-Control", "no-store")
	@ApiOperation({ summary: "Gera uma URL temporária para baixar o jogo" })
	@ApiParam({ name: "slug", example: "arrastar-formas" })
	@ApiOkResponse({ type: GameDownloadResponseDto })
	@ApiNotFoundResponse({ description: "Jogo ou pacote não encontrado." })
	@ApiServiceUnavailableResponse({
		description: "Download temporariamente indisponível.",
	})
	getDownload(@Param("slug") slug: string): Promise<GameDownloadResponseDto> {
		return this.getGameDownload.getDownload({ slug });
	}
}
