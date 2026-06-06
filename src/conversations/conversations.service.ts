import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Conversation } from './conversation.entity';
import { CreateConversationDto } from './dto/create-conversation.dto';
import { AiService } from '../ai/ai.service';
import { VoiceService } from '../voice/voice.service';

@Injectable()
export class ConversationsService {
    constructor(
        @InjectRepository(Conversation)
        private readonly conversationRepository: Repository<Conversation>,
        private readonly aiService: AiService,
        private readonly voiceService: VoiceService,
    ) {}

    async createMessage(data: CreateConversationDto) {
        const aiResult = await this.aiService.generateResponse(
        data.message,
        data.model,
        );

        const voiceId = process.env.LUMINEIA_VOICE_ID;

        let audioBase64: string | null = null;

        if (voiceId) {
        const voiceResult = await this.voiceService.textToSpeech(
            aiResult.response,
            voiceId,
        );

        audioBase64 = voiceResult.audioBase64;
        }

        const conversation = this.conversationRepository.create({
        user_id: data.user_id,
        agent_id: data.agent_id,
        user_message: data.message,
        ai_response: aiResult.response,
        model_used: aiResult.model,
        audio_url: undefined,
        });

        await this.conversationRepository.save(conversation);

        return {
        message: 'Mensaje procesado correctamente',
        response: aiResult.response,
        model: aiResult.model,
        audioBase64,
        conversation,
        };
    }

    findByUser(user_id: number) {
        return this.conversationRepository.find({
        where: { user_id },
        order: { created_at: 'DESC' },
        });
    }
}