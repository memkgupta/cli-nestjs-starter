import { Module, DynamicModule } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import { DB_TYPE } from 'src/constants';
import { ConnectOptions, DatabaseType, DataSourceOptions } from 'typeorm';
import { BaseDataSourceOptions } from 'typeorm/data-source/BaseDataSourceOptions.js';
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions.js';


export interface DatabaseConfig {
  type: DatabaseType;
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  database: string;
  synchronize?: boolean;
  autoLoadEntities?: boolean;

}

export class DBModule {
  static getOptions(configService:ConfigService):TypeOrmModuleOptions {
    const dbType = DB_TYPE as DatabaseConfig['type'];
   
    let options: TypeOrmModuleOptions;

    switch (dbType) {
      case 'postgres':
        options = {
          type: 'postgres',
          host: configService.get<string>('DATABASE_HOST'),
          port: configService.get<number>('DATABASE_PORT'),
          username: configService.get<string>('DATABASE_USER'),
          password: configService.get<string>('DATABASE_PASSWORD'),
          database: configService.get<string>('DATABASE_NAME'),
          synchronize: true,
          autoLoadEntities: true,
        };
        break;

      case 'mysql':
      case 'mariadb':
        options = {
          type: dbType,
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT) || 3306,
          username: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
          synchronize: true,
          autoLoadEntities: true,
        };
        break;

      case 'sqlite':
        options = {
          type: 'sqlite',
          database: process.env.DB_NAME || 'db.sqlite',
          synchronize: true,
          autoLoadEntities: true,
        };
        break;




      default:
        throw new Error(`Unsupported DB_TYPE: ${dbType}`);
    }

    return options
  }
}
