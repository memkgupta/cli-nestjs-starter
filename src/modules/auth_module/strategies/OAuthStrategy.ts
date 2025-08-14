import { Injectable } from '@nestjs/common';



import { TokenDTO } from '../dtos/TokenDTO';
import { Auth } from '../entities/auth.entity';
import { User } from 'src/modules/user_module/entities/user.entity';
import { Token } from '../entities/token.entity';

import axios from 'axios';
import { LoginRequest } from '../dtos/LoginRequest';
import { AuthResponse } from '../dtos/AuthResponse';
import { AuthTypeEnum } from '../enums/auth_type.enum';
import { TokenType } from '../enums/token_type.enum';
import { SignUpRequest } from '../dtos/SignupRequest';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '../../utils_module/common/JWTService';
import { UserService } from 'src/modules/user_module/user.service';
import { AuthStrategy } from './AuthStrategy';


export abstract class OAuthStrategy implements AuthStrategy  {
  protected tokenEndPoint: string;
  protected clientId: string;
  protected clientSecret: string;
  protected userInfoEndpoint: string;
  protected redirectUri: string;
  protected provider: string;
  protected grantType: string;

  constructor(
   
    @InjectRepository(Auth)
    protected readonly authRepository: Repository<Auth>,
    protected readonly jwtService: JwtService,
    @InjectRepository(Token)
    protected readonly tokenRepository: Repository<Token>,
    protected readonly userService:UserService
    
  ) {}

  private async exchangeToken(code: string): Promise<Record<string, string>> {
    const params = new URLSearchParams();
    params.append('grant_type', this.grantType || 'authorization_code');
    params.append('client_id', this.clientId);
    params.append('client_secret', this.clientSecret);
    params.append('redirect_uri', this.redirectUri);
    params.append('code', code);

    const response = await axios.post(this.tokenEndPoint, params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    return response.data;
  }

  private async fetchUserInfo(token: string): Promise<Record<string, any>> {
    const response = await axios.get(`${this.userInfoEndpoint}${token}`);
    return response.data;
  }

  protected abstract extractUser(userInfo: Record<string, any>): Promise<User>;
  protected abstract extractProviderId(userInfo: Record<string, any>): string;

  async login(loginRequest: LoginRequest): Promise<AuthResponse> {
    const tokenData = await this.exchangeToken(loginRequest.code!);
    const accessTokenFromProvider = tokenData['access_token'];

    const userInfo = await this.fetchUserInfo(accessTokenFromProvider);

    const user = await this.extractUser(userInfo);

    const auth:Auth = new Auth();
    auth.authType = AuthTypeEnum.OAUTH;
    auth.oAuthProvider = this.provider;
    auth.providerId = this.extractProviderId(userInfo);
    auth.email = user.email;
    auth.createdAt = new Date();
    auth.userId = user.id;
    await this.authRepository.save(auth);

    const access_token = this.jwtService.generateToken(user.email);
    const refresh_token = this.jwtService.generateToken(user.email);

    const refreshTokenEntity = new Token();
    refreshTokenEntity.auth = auth;
    refreshTokenEntity.token = refresh_token;
    refreshTokenEntity.type = TokenType.REFRESH_TOKEN;
    refreshTokenEntity.expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30); // 30 days
    refreshTokenEntity.created = new Date();
    await this.tokenRepository.save(refreshTokenEntity);
    const authResponse = new AuthResponse()
    const responseTokens = new TokenDTO()
    responseTokens.access_token = access_token
    responseTokens.refresh_token = refresh_token
    authResponse.tokens = responseTokens;
    authResponse.email = user.email;
    authResponse.id = user.id;
    authResponse.profile = user.profile;
    
    return authResponse
  }

 
}
