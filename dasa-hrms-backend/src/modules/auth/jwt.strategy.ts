import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_ACCESS_SECRET || 'dasa_hrms_super_secure_access_token_secret_key_2026_xyz',
    });
  }

  async validate(payload: UserSessionPayload): Promise<UserSessionPayload> {
    if (!payload.userId || !payload.tenantId) {
      throw new UnauthorizedException('Malformed token claims');
    }
    return payload;
  }
}
