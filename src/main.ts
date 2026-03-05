import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './all-exceptions.filter';
import { MyLoggerService } from './my-logger/my-logger.service';
import helmet from 'helmet';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(helmet())
   app.enableCors();
  const {httpAdapter} =app.get(HttpAdapterHost)
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter))
 app.useLogger(app.get(MyLoggerService));
  app.useGlobalPipes(new ValidationPipe())
  app.setGlobalPrefix('api')
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
