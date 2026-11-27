import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import type { App } from "supertest/types";
import { AppModule } from "../src/app.module";
import {
	GAME_STORAGE,
	type GameStorageRepository,
} from "../src/application/ports/out/game-storage.repository";

describe("API Games (e2e)", () => {
	const game = {
		slug: "arrastar-formas",
		name: "Arrastar Formas",
		version: "1.0.0",
	};
	const download = {
		url: "https://storage.example/download.zip",
		expiresIn: 300,
	};
	const createDownloadLink = jest.fn<
		ReturnType<GameStorageRepository["createDownloadLink"]>,
		[string]
	>();
	let app: INestApplication<App>;

	beforeAll(async () => {
		const module = await Test.createTestingModule({ imports: [AppModule] })
			.overrideProvider(GAME_STORAGE)
			.useValue({ createDownloadLink })
			.compile();
		app = module.createNestApplication();
		await app.init();
	});

	beforeEach(() => {
		createDownloadLink.mockReset().mockResolvedValue(download);
	});

	afterAll(async () => {
		await app?.close();
	});

	it("lists games from the local catalog", async () => {
		const response = await request(app.getHttpServer())
			.get("/games")
			.expect(200);
		expect(response.body).toContainEqual(game);
		expect(createDownloadLink).not.toHaveBeenCalled();
	});

	it("returns the public metadata for one game", async () => {
		await request(app.getHttpServer())
			.get(`/games/${game.slug}`)
			.expect(200, game);
		await request(app.getHttpServer()).get("/games/desconhecido").expect(404);
	});

	it("returns a signed download link as JSON", async () => {
		await request(app.getHttpServer())
			.get(`/games/${game.slug}/download`)
			.expect("cache-control", "no-store")
			.expect(200, download);
		expect(createDownloadLink).toHaveBeenCalledWith(
			"arrastar-formas/1.0.0.zip",
		);
	});

	it("returns 404 when the ZIP is missing", async () => {
		createDownloadLink.mockResolvedValueOnce(null);
		await request(app.getHttpServer())
			.get(`/games/${game.slug}/download`)
			.expect(404);
	});

	it("returns 503 when storage is unavailable", async () => {
		createDownloadLink.mockRejectedValueOnce(new Error("Storage offline"));
		await request(app.getHttpServer())
			.get(`/games/${game.slug}/download`)
			.expect(503);
	});
});
