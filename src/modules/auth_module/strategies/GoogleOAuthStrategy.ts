import { Injectable, InternalServerErrorException, OnModuleInit } from '@nestjs/common';
import { OAuthStrategy } from './OAuthStrategy';
import { User } from 'src/modules/user_module/entities/user.entity';

export class GoogleOAuthStrategy extends OAuthStrategy implements OnModuleInit {
  onModuleInit() {
    this.tokenEndPoint = 'https://oauth2.googleapis.com/token';
    this.userInfoEndpoint =
      'https://www.googleapis.com/oauth2/v3/userinfo?access_token=';
    this.clientId = process.env.GOOGLE_OAUTH_CLIENT_ID!;
    this.clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET!;
    this.redirectUri = 'http://localhost:8080/v1/oauth/callback/google';
    this.grantType = 'authorization_code';
    this.provider = 'GOOGLE';
  }

  protected async extractUser(userInfo: Record<string, any>): Promise<User> {
    const email = userInfo.email as string;
    const auth = await this.authRepository.findOneBy({ email });

    if (!auth) {
      const user = new User();
      user.name = userInfo.name as string;
      user.email = email;
      user.profile = userInfo.picture as string;

      await this.userService.saveUser(user);
      return user;
    } else {
      const user = await this.userService.getUserById(auth.userId);
      if (!user) {
        throw new InternalServerErrorException('Something went wrong');
      }
      return user;
    }
  }

  protected extractProviderId(userInfo: Record<string, any>): string {
    return userInfo.sub as string;
  }
}
