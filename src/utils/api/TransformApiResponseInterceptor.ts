import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { APIResponse } from 'src/types/api';


export class TransformResponseInterceptor<T>
  implements NestInterceptor<T, T|APIResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<T|APIResponse<T>> {
    const ctx = context.switchToHttp(); // get HTTP context
      const response: Response = ctx.getResponse();
  const request: Request = ctx.getRequest();

  // Skip transformation if headers already sent (redirects, streams, etc.)
  if (response.headersSent) {
    return next.handle();
  }

  // Skip transformation for Swagger routes
  if (request.path.startsWith('/api-docs') || request.path === '/api-json') {
    return next.handle();
  }

    return next.handle().pipe(
      map((data) => ({
        sucess:true,
        data,
        status:response.statusCode,
        timestamp: new Date(),
      })),
    );
  }
}
