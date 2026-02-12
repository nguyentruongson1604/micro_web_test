import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { AppService } from './app.service';
import { Observable } from 'rxjs';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('SHOP_SERVICE') private readonly shopClient: ClientProxy,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('products')
  getProducts(): Observable<any> {
    console.log('run hereee');
    
    return this.shopClient.send({ cmd: 'get_products' }, {});
  }

  @Get('shop/health')
  getShopHealth(): Observable<any> {
    return this.shopClient.send({ cmd: 'health_check' }, {});
  }
}
