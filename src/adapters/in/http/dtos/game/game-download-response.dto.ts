import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class GameDownloadResponseDto {
	@IsString()
	@ApiProperty({
		format: "uri",
		description: "URL assinada para baixar o ZIP.",
	})
	url: string;

	@IsNumber()
	@ApiProperty({ example: 300, description: "Validade da URL em segundos." })
	expiresIn: number;

	constructor (
		url: string,
		expiresIn: number
	){
		this.url = url,
		this.expiresIn = expiresIn
	}
}
