import { Body, Controller, Post } from '@nestjs/common';

import { VoiceService } from './voice.service';
import { TextToSpeechDto } from './dto/text-to-speech.dto';

@Controller('voice')
export class VoiceController {
  constructor(private readonly voiceService: VoiceService) {}

  @Post('text-to-speech')
  textToSpeech(@Body() data: TextToSpeechDto) {
    return this.voiceService.textToSpeech(data.text, data.voiceId);
  }
}