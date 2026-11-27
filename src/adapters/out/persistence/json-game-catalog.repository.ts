import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { GameCatalogRepository } from "../../../application/ports/out/game-catalog.repository";
import type { Game } from "../../../domain/entities/game";

export class JsonGameCatalogRepository implements GameCatalogRepository {
	constructor(
		private readonly catalogPath = resolve(process.cwd(), "catalog.json"),
	) {}

	async list(): Promise<Game[]> {
		const catalog: unknown = JSON.parse(
			await readFile(this.catalogPath, "utf8"),
		);
		if (!Array.isArray(catalog)) {
			throw new Error("O catalog.json contém entradas inválidas.");
		}
		return catalog;
	}

	async findBySlug(slug: string): Promise<Game | null> {
		const games = await this.list();
		return games.find((game) => game.slug === slug) ?? null;
	}
}
