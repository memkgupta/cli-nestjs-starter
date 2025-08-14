import { Inject, Injectable, Scope, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Token } from "./entities/token.entity";
import { Auth } from "./entities/auth.entity";
import { Repository } from "typeorm";
import { LoginRequest } from "./dtos/LoginRequest";
import { AuthStrategy } from "./strategies/AuthStrategy";
import { AuthResponse } from "./dtos/AuthResponse";
import { SignUpRequest } from "./dtos/SignupRequest";
import { User } from "../user_module/entities/user.entity";
import { REQUEST } from "@nestjs/core";
import { UserService } from "../user_module/user.service";
import { EmailAuthStrategy } from "./strategies/EmailAuthStrategy";

@Injectable({ scope: Scope.REQUEST })
export class AuthService{
    constructor(
        
        private userService:UserService,
         @Inject(REQUEST) private readonly request: any,
    ){}
  async login(loginRequest: LoginRequest, strategy: AuthStrategy): Promise<AuthResponse> {
    return strategy.login(loginRequest);
  }

  async signup(signUpRequest: SignUpRequest, strategy: EmailAuthStrategy): Promise<AuthResponse> {
    return strategy.signup(signUpRequest);
  }

  async getCurrentUser(): Promise<User> {
    const userFromReq = this.request.user; // This is set by JWT/AuthGuard

    if (!userFromReq) {
      throw new UnauthorizedException('Unauthenticated');
    }

    // Assuming userFromReq contains an `email` (like Spring Security's UserDetails)
    const user = await this.userService.getUserByEmail(userFromReq.email);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }
}
