import { Body, Controller, Post } from '@nestjs/common';

import { AiService } from './ai.service';
import { AiMessageDto } from './dto/ai-message.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('message')
  generateResponse(@Body() data: AiMessageDto) {
    return this.aiService.generateResponse(data.message, data.model);
  }
}