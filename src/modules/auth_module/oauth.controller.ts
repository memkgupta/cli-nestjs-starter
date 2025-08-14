import { Controller, Get, Param, Query } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { OAuthStrategyFactory } from "./strategies/OAuthStrategyFactory";
import { LoginRequest } from "./dtos/LoginRequest";
import { AuthResponse } from "./dtos/AuthResponse";

@Controller("/oauth/callback")
export class OAuthController{
    constructor(
        private authService:AuthService,
        private strategyFactory:OAuthStrategyFactory
    ){}
    @Get(":provider")
    async oAuthCallback(@Param('provider') provider:string,@Query('code') code:string):Promise<AuthResponse>
    {
        const strategy = this.strategyFactory.getStrategy(provider);
        const loginRequest = new LoginRequest()
        loginRequest.code = code;
        const authResponse = this.authService.login(loginRequest,strategy)
        return authResponse;
    }
}