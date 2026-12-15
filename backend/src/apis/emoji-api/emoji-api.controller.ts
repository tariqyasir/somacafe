import { Controller, Get, Res } from '@nestjs/common';
import * as fs from 'fs';

// Standard emoji catalogue, served from the bundled emojis.json
// (emoji-mart Twitter set 14).
@Controller('emoji-api')
export class EmojiApiController {
  @Get()
  getEmojis(@Res() res) {
    try {
      const data = JSON.parse(fs.readFileSync('emojis.json', 'utf8'));
      res.json(data);
    } catch (e) {
      res.status(500).json({ message: 'Emoji catalogue unavailable' });
    }
  }
}
