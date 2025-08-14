import { Module, DynamicModule } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import { DB_TYPE } from 'src/constants';

dotenv.config();

export interface DatabaseConfig {
  type: 'postgres' | 'mysql' | 'mariadb' | 'sqlite';
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  database: string;
  synchronize?: boolean;
  autoLoadEntities?: boolean;
  url?: string; // For MongoDB or connection string DBs
}

@Module({})
export class DBModule {
  static forRoot(): DynamicModule {
    const dbType = DB_TYPE as DatabaseConfig['type'];

    let options: TypeOrmModuleOptions;

    switch (dbType) {
      case 'postgres':
        options = {
          type: 'postgres',
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT) || 5432,
          username: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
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

    return {
      module: DBModule,
      imports: [TypeOrmModule.forRoot(options)],
    };
  }
}
