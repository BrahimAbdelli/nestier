import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigServerModel } from '@shared/config/models/config-server.model';
import { AppInitializer } from './app.initializer';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app: NestExpressApplication = await NestFactory.create<NestExpressApplication>(AppModule, {
    cors: true,
  });
  const { configService, logger } = AppInitializer.initializeApp(app);
  const { port, hostname }: ConfigServerModel = configService.getOrThrow<ConfigServerModel>('server');
  try {
    await app.listen(port, hostname);
    logger.log(`Listening on port ${port}`);
  } catch (e: unknown) {
    logger.error(`Server cannot be started on port ${port}`, e);
  }
}
bootstrap();
