import { Module } from "@nestjs/common";
import { GamesModule } from "./infrastructure/config/games.module";

@Module({
	imports: [GamesModule],
})
export class AppModule {}
