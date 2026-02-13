import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    OneToMany,
    CreateDateColumn,
} from 'typeorm';
import { OrderItem } from './order-item.entity';

export enum OrderStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    SHIPPED = 'shipped',
    DELIVERED = 'delivered',
    CANCELLED = 'cancelled',
}

@Entity('orders')
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    customerPhone: string;

    @Column({ nullable: true })
    customerName: string;

    @OneToMany(() => OrderItem, (orderItem) => orderItem.order, {
        cascade: true,
        eager: true,
    })
    items: OrderItem[];

    @Column('decimal', { precision: 10, scale: 2 })
    total: number;

    @Column({
        type: 'text',
        default: OrderStatus.PENDING,
    })
    status: OrderStatus;

    @Column({ type: 'text', nullable: true })
    shippingAddress: string;

    @Column({ type: 'text', nullable: true })
    notes: string;

    @CreateDateColumn()
    createdAt: Date;
}
