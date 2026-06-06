import { IsEnum, IsString } from 'class-validator';
import { AgentType } from '../agents.entity';

export class CreateAgentDto {
    @IsString()
    name!: string;

    @IsString()
    description!: string;

    @IsEnum(AgentType)
    type!: AgentType;
}