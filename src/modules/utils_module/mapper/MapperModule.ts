import { Module, OnModuleInit } from "@nestjs/common";
import { MapperFactory } from "./MapperFactory";
import { UserDTOMapper } from "src/modules/user_module/utils/UserDTOMapper";
import { User } from "src/modules/user_module/entities/user.entity";

@Module({
  imports:[UserDTOMapper],
  providers: [MapperFactory],
  exports: [MapperFactory],
})
export class MapperModule implements OnModuleInit {
  constructor(
    private readonly mapperFactory: MapperFactory,
    private readonly userMapper: UserDTOMapper,
  ) {}

  onModuleInit() {
    this.mapperFactory.register(User, this.userMapper);
   
  }
}
