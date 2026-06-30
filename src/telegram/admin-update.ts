import { Action, Ctx, Update } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { UserService } from '../users/user.service';
type CtxWithMatch = Context & { match: RegExpExecArray };

@Update()
export class AdminUpdate {
  constructor(private userService: UserService) {}

  @Action(/approve_(.+)/)
  async approve(@Ctx() ctx: CtxWithMatch) {
    const userId = ctx.match[1];
    await this.userService.update(userId, { status: 'approved' });

    await ctx.answerCbQuery('✅ Approved');
    await ctx.editMessageText(`✅ User ${userId} Approved by Admin`);
  }

  @Action(/reject_(.+)/)
  async reject(@Ctx() ctx: CtxWithMatch) {
    const userId = ctx.match[1];
    await this.userService.update(userId, { status: 'rejected' });

    await ctx.answerCbQuery('❌ Rejected');
    await ctx.editMessageText(`❌ User ${userId} Rejected by Admin`);
  }
}