import { Module } from "@nestjs/common";
import { GamesModule } from "./infrastructure/modules/games.module";

@Module({
	imports: [GamesModule],
})
export class AppModule {}
