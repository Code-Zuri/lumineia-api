import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateConversationDto {
    @IsNumber()
    user_id!: number;

    @IsNumber()
    agent_id!: number;

    @IsString()
    message!: string;

    @IsOptional()
    @IsString()
    model?: string;
}