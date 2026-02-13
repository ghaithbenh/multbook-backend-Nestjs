import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
import { Product } from './product.entity';

@Entity('order_items')
export class OrderItem {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
    order: Order;

    @Column()
    orderId: number;

    @ManyToOne(() => Product, { eager: true })
    product: Product;

    @Column()
    productId: number;

    @Column()
    quantity: number;

    @Column()
    size: string;

    @Column()
    color: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;
}
