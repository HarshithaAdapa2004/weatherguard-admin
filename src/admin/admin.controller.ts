import { Controller, Post, Param, Body } from '@nestjs/common';
import { AdminService } from './admin.service';
import { Update, Action, Ctx } from 'nestjs-telegraf';
import { Context } from 'telegraf';

@Controller('admin')
@Update()
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Post('approve/:id')
  async approveUser(@Param('id') id: string, @Body() body: { name: string; email: string }) {
    return this.adminService.sendApprovalRequest(id, body.name, body.email);
  }

  @Action(/approve_(.+)/)
  async handleApprove(@Ctx() ctx: Context) {
    const callbackQuery = ctx.callbackQuery as any;
    const data = callbackQuery?.data;
    if (!data) return; // ← idhi key change
    const userId = data.split('_')[1]; // approve_USERID
    await ctx.answerCbQuery('Approving...');
    await this.adminService.approveUser(userId);
    await ctx.editMessageText(`✅ User approved: ${userId}`);
  }

  @Action(/reject_(.+)/)
  async handleReject(@Ctx() ctx: Context) {
    const callbackQuery = ctx.callbackQuery as any;
    const data = callbackQuery?.data;
    const userId = data.split('_')[1];
    await ctx.answerCbQuery('Rejecting...');
    await this.adminService.rejectUser(userId);
    await ctx.editMessageText(`❌ User rejected: ${userId}`);
  }
}