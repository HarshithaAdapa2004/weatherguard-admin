import { Injectable, OnModuleInit } from '@nestjs/common';
import { Telegraf } from 'telegraf';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './users/user.schema';

@Injectable()
export class TelegramService implements OnModuleInit {
  public bot: Telegraf;

  constructor(@InjectModel(User.name) private userModel: Model<User>) {
    this.bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN!);
  }

  async onModuleInit() {
    await this.bot.telegram.deleteWebhook({ drop_pending_updates: true });
    console.log('🧹 Old webhook cleared');

    let retries = 3;
    while (retries > 0) {
      try {
        await this.bot.launch();
        console.log('🤖 Bot started successfully');
        break;
      } catch (error: any) {
        if (error.message.includes('409')) {
          console.log(`⚠️ 409 error, retrying... ${retries} left`);
          await new Promise(resolve => setTimeout(resolve, 5000));
          retries--;
        } else {
          throw error;
        }
      }
    }

    // /start command - chatId dorukutundi
    this.bot.command('start', async (ctx) => {
      const chatId = ctx.chat.id.toString();
      const username = ctx.from.username || ctx.from.first_name;
      ctx.reply(`👋 Hi ${username}!\nYour Chat ID: ${chatId}\nCopy this for ADMIN_CHAT_ID`);
      console.log('ChatId:', chatId);
    });

    // Approve button
    this.bot.action(/approve_(.+)/, async (ctx) => {
      const userId = ctx.match[1];
      await this.userModel.findByIdAndUpdate(userId, { status: 'approved' });
      await ctx.editMessageText(`✅ User ${userId} Approved by Admin`);

      const user = await this.userModel.findById(userId);
      if (user?.telegramChatId) {
        await this.bot.telegram.sendMessage(
          user.telegramChatId,
          '🎉 Approved! You will now receive weather alerts.'
        );
      }
    });

    // Reject button
    this.bot.action(/reject_(.+)/, async (ctx) => {
      const userId = ctx.match[1];
      await this.userModel.findByIdAndUpdate(userId, { status: 'rejected' });
      await ctx.editMessageText(`❌ User ${userId} Rejected by Admin`);
    });

    process.once('SIGINT', () => this.bot.stop('SIGINT'));
    process.once('SIGTERM', () => this.bot.stop('SIGTERM'));
  }

  // Admin ki approval request pampadaniki - public method
  async sendApprovalRequest(user: any, adminChatId: string) {
    const message = `🔔 New Access Request\n\nName: ${user.name}\nEmail: ${user.email}\nID: ${user._id}\n\nApprove this user?`;

    await this.bot.telegram.sendMessage(adminChatId, message, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Approve', callback_data: `approve_${user._id}` },
            { text: '❌ Reject', callback_data: `reject_${user._id}` }
          ]
        ]
      }
    });
  }
}