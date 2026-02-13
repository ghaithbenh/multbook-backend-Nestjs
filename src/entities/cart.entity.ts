import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    OneToMany,
    CreateDateColumn,
} from 'typeorm';
import { CartItem } from './cart-item.entity';

@Entity('carts')
export class Cart {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    sessionId: string;

    @OneToMany(() => CartItem, (cartItem) => cartItem.cart, {
        cascade: true,
        eager: true,
    })
    items: CartItem[];

    @Column('decimal', { precision: 10, scale: 2, default: 0 })
    total: number;

    @CreateDateColumn()
    createdAt: Date;
}
