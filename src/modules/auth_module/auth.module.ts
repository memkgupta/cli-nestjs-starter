import { MiddlewareConsumer, Module, NestModule, RequestMethod } from "@nestjs/common";
import { AuthMiddleware } from "src/middlewares/auth.middleware";
import { AuthController } from "./auth.controller";
import { JwtService } from "src/modules/utils_module/common/JWTService";
import { OAuthController } from "./oauth.controller";
import { AuthService } from "./auth.service";
import { PasswordEncoder } from "./utils/PasswordEncoder";
import { EmailAuthStrategy } from "./strategies/EmailAuthStrategy";
import { OAuthStrategy } from "./strategies/OAuthStrategy";
import { OAuthStrategyFactory } from "./strategies/OAuthStrategyFactory";
import { UserService } from "../user_module/user.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Auth } from "./entities/auth.entity";
import { Token } from "./entities/token.entity";
import { UserModule } from "../user_module/user.module";

@Module({
imports:[UserModule,TypeOrmModule.forFeature([Auth,Token])],
controllers:[AuthController,OAuthController],
providers:[AuthService,PasswordEncoder,EmailAuthStrategy,OAuthStrategyFactory],
})
export class AuthModule implements NestModule{
     configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .forRoutes({
        method:RequestMethod.GET,
        path:"auth/me",

      });
  }
};