// jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService, SafeUser } from './auth.service';

interface JwtPayload {
  sub: number;
  email: string;
  name: string;
  tokenVersion: number; // 👈 new
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'SUPER_SECRET_JWT_KEY', // or ConfigService.get('JWT_SECRET')
    });
  }

  async validate(payload: JwtPayload): Promise<SafeUser> {
    const user = await this.authService.findById(payload.sub);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // 👇 critical: compare tokenVersion
    if (user.tokenVersion !== payload.tokenVersion) {
      throw new UnauthorizedException('Token has been expired');
    }

    // user is already SafeUser (no password)
    return user;
  }
}
