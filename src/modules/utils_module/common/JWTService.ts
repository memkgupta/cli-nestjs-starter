import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtService {
  private readonly secretKey = 'RqxPOuVfHoBA8Uq40MhJvfY6qEHOOWWvg6N9W9vt23s='; // same as in Java
  

  generateToken(username: string): string {
    const claims = {};
    return jwt.sign(
      {
        ...claims,
        sub: username, 
       
      },
      this.secretKey,
      {
        expiresIn: '1d',
      },
    );
  }

  generateTokenWithExpiry(username: string, expiry: Date): string {
    const claims = {};
    const expiresInSeconds = Math.floor((expiry.getTime() - Date.now()) / 1000);

    return jwt.sign(
      {
        ...claims,
        sub: username,
        
      },
      this.secretKey,
      {
        expiresIn: expiresInSeconds,
      },
    );
  }

  extractUserName(token: string): string {
    const decoded = this.extractClaims(token);
    return decoded?.sub || '';
  }

  private extractClaims(token: string): any {
    try {
      return jwt.verify(token, this.secretKey) as jwt.JwtPayload;
    } catch (err) {
      return null;
    }
  }

  isTokenValid(token: string, username: string): boolean {
    const userNameFromToken = this.extractUserName(token);
    return (
      userNameFromToken === username &&
      !this.isTokenExpired(token)
    );
  }

  isTokenExpired(token: string): boolean {
    const decoded = this.extractClaims(token);
    if (!decoded || !decoded.exp) return true;
    return decoded.exp * 1000 < Date.now();
  }
}
