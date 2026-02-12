import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './modules/product/product.module';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'SHOP_SERVICE',
        transport: Transport.TCP,
        options: {
          host: 'shop-server',
          port: 3001,
        },
      },
    ]),
    ProductModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
