// src/common/middlewares/auth.middleware.ts
import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtService } from 'src/modules/utils_module/common/JWTService';
 // your custom JWT service

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('No token provided');
    }
    const token = authHeader.split(' ')[1];
    if( this.jwtService.isTokenExpired(token))
    {
        throw new UnauthorizedException('Invalid or expired token');
    }
    try {
      const username = this.jwtService.extractUserName(token);
      (req as any).user ={username}; // attach decoded user to request
      next();
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
