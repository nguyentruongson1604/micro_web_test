import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  healthCheck(): string {
    return 'Shop Service is healthy!';
  }

  getProducts(): any[] {
    return [
      {
        id: 1,
        name: 'Product 1',
        price: 99.99,
        description: 'This is product 1',
      },
      {
        id: 2,
        name: 'Product 2',
        price: 149.99,
        description: 'This is product 2',
      },
      {
        id: 3,
        name: 'Product 3',
        price: 199.99,
        description: 'This is product 3',
      },
    ];
  }
}
