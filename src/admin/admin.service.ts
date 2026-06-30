import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import { User, UserDocument } from '../users/user.schema';
import { TelegramService } from '../telegram.service';

@Injectable()
export class AdminService {
  private adminChatId: number;

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private telegramService: TelegramService,
    private configService: ConfigService
  ) {
    const chatId = this.configService.get<string>('ADMIN_CHAT_ID');
    if (!chatId) throw new Error('ADMIN_CHAT_ID missing in.env');
    this.adminChatId = Number(chatId);
  }

  async sendApprovalRequest(userId: string, name: string, email: string) {
    const message = `📢 New registration request:\n\n👤 Name: ${name}\n📧 Email: ${email}\n🆔 ID: ${userId}\n\nApprove cheyyala?`;

    await this.telegramService.bot.telegram.sendMessage(this.adminChatId, message, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Approve', callback_data: `approve_${userId}` },
            { text: '❌ Reject', callback_data: `reject_${userId}` }
          ]
        ]
      }
    });

    return { message: 'Approval request sent to admin on Telegram' };
  }

  async approveUser(userId: string) {
    await this.userModel.findByIdAndUpdate(userId, { status: 'approved' });
    console.log(`User ${userId} approved`);
    return { message: 'User approved' };
  }

  async rejectUser(userId: string) {
    await this.userModel.findByIdAndUpdate(userId, { status: 'rejected' });
    console.log(`User ${userId} rejected`);
    return { message: 'User rejected' };
  }

  async getPendingUsers() {
    return this.userModel.find({ status: 'pending' });
  }
}