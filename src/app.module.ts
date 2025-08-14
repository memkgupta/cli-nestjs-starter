import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './modules/auth_module/auth.module';
import { UtilsModule } from './modules/utils_module/utils.module';
import { UserModule } from './modules/user_module/user.module';
import { ConfigModule } from '@nestjs/config';
import { DBModule } from './config/db.module';
@Module({
  imports: [ConfigModule.forRoot(
    {
      isGlobal:true,
      expandVariables:true
    }
  ),
    DBModule,AuthModule,UtilsModule,UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
