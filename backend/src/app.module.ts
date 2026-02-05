import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ProductosModule } from './products/products.module';
import { SalesModule } from './sales/sales.module';

@Module({
  imports: [AuthModule, ProductosModule, SalesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
