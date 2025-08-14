import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { UserDTOMapper } from "./utils/UserDTOMapper";
import { AuthMiddleware } from "src/middlewares/auth.middleware";

@Module({
    imports:[TypeOrmModule.forFeature([User])],
    controllers:[UserController],
    providers:[UserService,UserDTOMapper],
    exports:[UserService,UserDTOMapper]
})
export class UserModule implements NestModule{
 configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .forRoutes(UserController); 
  }
};