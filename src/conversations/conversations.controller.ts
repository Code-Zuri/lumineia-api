import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { ConversationsService } from './conversations.service';
import { CreateConversationDto } from './dto/create-conversation.dto';

@Controller('conversations')
export class ConversationsController {
    constructor(private readonly conversationsService: ConversationsService) {}

    @Post('message')
    createMessage(@Body() data: CreateConversationDto) {
        return this.conversationsService.createMessage(data);
    }

    @Get('user/:user_id')
    findByUser(@Param('user_id') user_id: string) {
            return this.conversationsService.findByUser(Number(user_id));
    }
}