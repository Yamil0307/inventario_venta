import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Agregar prefijo global /api a todas las rutas
  app.setGlobalPrefix('api');

  // Configurar CORS para desarrollo y producción
  const corsOptions = {
    origin: (origin, callback) => {
      const allowedOrigins = [
        'http://localhost:5173', // Desarrollo
        'http://localhost:3000', // Desarrollo
        process.env.FRONTEND_URL, // URL del frontend en producción
      ].filter(Boolean); // Elimina valores undefined

      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true, // Permitir cookies
    optionsSuccessStatus: 200,
  };

  app.enableCors(corsOptions);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
