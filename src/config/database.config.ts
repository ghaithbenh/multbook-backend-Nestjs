import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Category } from '../entities/category.entity';
import { Product } from '../entities/product.entity';
import { Cart } from '../entities/cart.entity';
import { CartItem } from '../entities/cart-item.entity';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';

export const databaseConfig: TypeOrmModuleOptions = {
    type: 'better-sqlite3',
    database: 'ecommerce.db',
    entities: [Category, Product, Cart, CartItem, Order, OrderItem],
    synchronize: true, // Auto-create tables (set to false in production)
    logging: false,
};
