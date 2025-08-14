import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch() 
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Default values
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message:any = 'Internal server error';

    // If it's an HttpException, get status and message
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = exception.getResponse() as string | { message: any };
    }

  
    response.status(status).json({
      success:false,
      statusCode: status,
      error:message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
