import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern({ cmd: 'health_check' })
  healthCheck(): string {
    return this.appService.healthCheck();
  }

  @MessagePattern({ cmd: 'get_products' })
  getProducts(): any[] {
    console.log('run in shoppp');
    
    return this.appService.getProducts();
  }
}
