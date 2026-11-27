import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
	if (existsSync(".env")) {
		loadEnvFile();
	}

	const app = await NestFactory.create(AppModule);
	const swaggerConfig = new DocumentBuilder()
		.setTitle("Trilha Azul — API Games")
		.setDescription("Catálogo de jogos e links temporários para download.")
		.setVersion("1.0.0")
		.build();
	SwaggerModule.setup("docs", app, () =>
		SwaggerModule.createDocument(app, swaggerConfig),
	);

	await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
