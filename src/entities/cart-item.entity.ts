import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Cart } from './cart.entity';
import { Product } from './product.entity';

@Entity('cart_items')
export class CartItem {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: 'CASCADE' })
    cart: Cart;

    @Column()
    cartId: number;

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
