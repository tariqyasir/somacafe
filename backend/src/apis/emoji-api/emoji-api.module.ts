import { Module } from '@nestjs/common';
import { EmojiApiController } from './emoji-api.controller';
import { EmojiApiService } from './emoji-api.service';

@Module({
  controllers: [EmojiApiController],
  providers: [EmojiApiService],
})
export class EmojiApiModule {}
