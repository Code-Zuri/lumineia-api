import { Injectable, InternalServerErrorException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class VoiceService {
    async textToSpeech(text: string, voiceId: string) {
        const apiKey = process.env.ELEVENLABS_API_KEY;

        if (!apiKey) {
        throw new InternalServerErrorException(
            'ELEVENLABS_API_KEY no está configurada en el archivo .env',
        );
        }

        try {
        const response = await axios.post(
            `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
            {
            text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
                stability: 0.5,
                similarity_boost: 0.8,
            },
            },
            {
            headers: {
                'xi-api-key': apiKey,
                'Content-Type': 'application/json',
                Accept: 'audio/mpeg',
            },
            responseType: 'arraybuffer',
            },
        );

        return {
            message: 'Audio generado correctamente',
            audioBase64: Buffer.from(response.data).toString('base64'),
        };
        } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log('Error ElevenLabs:', error.response?.data);
            console.log('Status:', error.response?.status);

            throw new InternalServerErrorException({
            message: 'Error al generar audio con ElevenLabs',
            status: error.response?.status,
            details: error.response?.data?.toString(),
            });
        }

        throw new InternalServerErrorException(
            'Error desconocido al generar audio',
        );
        }
    }
}