import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Category } from './category.entity';

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column('text')
    description: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @ManyToOne(() => Category, (category) => category.products, {
        onDelete: 'SET NULL',
    })
    category: Category;

    @Column({ nullable: true })
    categoryId: number;

    @Column('simple-array')
    sizes: string[];

    @Column('simple-array')
    colors: string[];

    @Column({ nullable: true })
    material: string;

    @Column({ nullable: true })
    brand: string;

    @Column({ default: 0 })
    stock: number;

    @Column({ unique: true })
    sku: string;

    @Column({ nullable: true })
    imageUrl: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
