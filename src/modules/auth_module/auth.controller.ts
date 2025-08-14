import { Body, Controller, Get, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { SignUpRequest } from "./dtos/SignupRequest";
import { AuthResponse } from "./dtos/AuthResponse";
import { LoginRequest } from "./dtos/LoginRequest";
import { EmailAuthStrategy } from "./strategies/EmailAuthStrategy";
import { UserDTO } from "../user_module/dtos/UserDTO";
import { User } from "../user_module/entities/user.entity";

import { MapperFactory } from "src/modules/utils_module/mapper/MapperFactory";

@Controller("/auth")
export class AuthController{
    constructor(private readonly authService:AuthService,
                private emailAuthStrategy:EmailAuthStrategy,
                private mapperFactory:MapperFactory
    ){}
      @Post('signup')
  async signup(@Body() signUpRequest: SignUpRequest): Promise<AuthResponse> {
    return await this.authService.signup(signUpRequest, this.emailAuthStrategy);
  }

  // ✅ Login endpoint
  @Post('login')
  async login(@Body() loginRequest: LoginRequest): Promise<AuthResponse> {
    return await this.authService.login(loginRequest, this.emailAuthStrategy);
  }

  // ✅ Authenticated user info
  @Get('me')
  async getMe(): Promise<UserDTO> {
    const user: User = await this.authService.getCurrentUser();
    return  this.mapperFactory.getMapper<User,UserDTO>(User).map(user);
  }
}