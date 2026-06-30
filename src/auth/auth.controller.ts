import { Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import axios from 'axios';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleAuth() {}

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect(@Req() req, @Res() res) {
    const user = await this.authService.validate(req.user);
    const result = await this.authService.login(user);
    return res.json({ access_token:result.access_token });
  }

  @Post('get-chatid')
async getChatId() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const res = await axios.get(`https://api.telegram.org/bot${token}/getUpdates`);

  if (res.data.result.length > 0) {
    const chatId = res.data.result[0].message.chat.id;
    console.log('ChatId:', chatId);
    return { chatId };
  } else {
    return { error: 'Bot ki munde /start kottu ra' };
  }
}
}