import { Global, Module } from "@nestjs/common";
import { JwtService } from "./common/JWTService";
import { MapperFactory } from "./mapper/MapperFactory";

@Global()
@Module({
    providers:[
        JwtService,MapperFactory,
    ],
    exports:[
        JwtService,MapperFactory,
    ]
})
export class UtilsModule{}