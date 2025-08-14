import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { API_DOCS_DESCRIPTION, API_DOCS_TITLE, API_DOCS_VERSION } from './constants';
async function bootstrap() {

  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle(API_DOCS_TITLE)
    .setDescription(API_DOCS_DESCRIPTION)
    .setVersion(API_DOCS_VERSION)
    .addBearerAuth() 
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
