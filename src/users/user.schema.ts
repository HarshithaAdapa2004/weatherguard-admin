import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  email?: string;

  @Prop()
  firstName?: string;

  @Prop()
  lastName?: string;

  @Prop()
  picture?: string;

  @Prop()
  googleId?: string;

  @Prop({ default: 'user', enum: ['user', 'admin'] })
  role?: 'user' | 'admin';

  @Prop({ default: 'pending', enum: ['pending', 'approved', 'rejected'] })
  status?: 'pending' | 'approved' | 'rejected';

  @Prop({ type: String, default: null })
  telegramChatId!: string;

}

export const UserSchema = SchemaFactory.createForClass(User);