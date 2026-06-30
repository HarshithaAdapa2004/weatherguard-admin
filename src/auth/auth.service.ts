import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../users/user.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async validate(profile: any) {
    const email = profile._json?.email || profile.email || profile.emails?.[0]?.value;
    const firstName = profile._json?.given_name || profile.name?.givenName;
    const lastName = profile._json?.family_name || profile.name?.familyName;
    const picture = profile._json?.picture || profile.photos?.[0]?.value;
    const googleId = profile._json?.sub || profile.id;

    console.log('Google Email:', email);

    if (!email) {
      throw new Error('Google nunchi email raaledhu. Scope check cheyyi');
    }

    let user = await this.userModel.findOne({ email });

    if (!user) {
      user = await this.userModel.create({
        email,
        firstName,
        lastName,
        picture,
        googleId,
        role: 'user',
        status: 'pending',
      });
    }
    return user;
  }

  async login(user: User) {
    const payload = { email: user.email, sub: (user as any)._id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}