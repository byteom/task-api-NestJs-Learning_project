/**
 * main.ts — Application entry point
 *
 * NestJS app yahan se start hoti hai. Flow:
 * 1. NestFactory AppModule se app instance banata hai
 * 2. Global pipes/middleware configure hote hain
 * 3. Server listen karta hai (default port 3000)
 */
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // AppModule root module hai — saare features yahan register hote hain
  const app = await NestFactory.create(AppModule);

  /**
   * ValidationPipe — har incoming request body ko DTO rules se validate karta hai.
   * - whitelist: DTO me na ho wale fields hata deta hai (security)
   * - forbidNonWhitelisted: extra fields bheje to 400 error
   *
   * Iske bina @IsString(), @IsNotEmpty() jaise decorators kaam nahi karenge.
   */
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // PORT env variable se le sakte ho, warna 3000 use hoga
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
