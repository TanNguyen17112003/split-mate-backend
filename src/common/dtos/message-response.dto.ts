import { ApiProperty } from "@nestjs/swagger";

export class MessageResponseDto {
  @ApiProperty({ example: 'Request received', description: 'The message returned in the response' })
  message: string;
}