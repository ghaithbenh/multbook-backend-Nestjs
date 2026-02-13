import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { Product } from '../entities/product.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private ordersRepository: Repository<Order>,
        @InjectRepository(OrderItem)
        private orderItemsRepository: Repository<OrderItem>,
        @InjectRepository(Product)
        private productsRepository: Repository<Product>,
    ) { }

    async create(createOrderDto: CreateOrderDto): Promise<Order> {
        const { customerPhone, customerName, items, shippingAddress, notes } = createOrderDto;

        // Calculate total and validate products
        let total = 0;
        const orderItems: OrderItem[] = [];

        for (const item of items) {
            const product = await this.productsRepository.findOne({
                where: { id: item.productId },
            });

            if (!product) {
                throw new NotFoundException(`Product with ID ${item.productId} not found`);
            }

            if (product.stock < item.quantity) {
                throw new BadRequestException(
                    `Insufficient stock for product ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`
                );
            }

            // Create order item
            const orderItem = this.orderItemsRepository.create({
                product,
                productId: product.id,
                quantity: item.quantity,
                size: item.size,
                color: item.color,
                price: product.price,
            });

            orderItems.push(orderItem);
            total += Number(product.price) * item.quantity;

            // Update product stock
            product.stock -= item.quantity;
            await this.productsRepository.save(product);
        }

        // Create order
        const order = this.ordersRepository.create({
            customerPhone,
            customerName,
            items: orderItems,
            total,
            status: OrderStatus.PENDING,
            shippingAddress,
            notes,
        });

        return await this.ordersRepository.save(order);
    }

    async findAll(page: number = 1, limit: number = 20): Promise<{
        data: Order[];
        total: number;
        page: number;
        limit: number;
    }> {
        const skip = (page - 1) * limit;
        const [data, total] = await this.ordersRepository.findAndCount({
            skip,
            take: limit,
            order: { createdAt: 'DESC' },
        });

        return { data, total, page, limit };
    }

    async findByPhone(phoneNumber: string): Promise<Order[]> {
        return await this.ordersRepository.find({
            where: { customerPhone: phoneNumber },
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: number): Promise<Order> {
        const order = await this.ordersRepository.findOne({
            where: { id },
        });
        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }

    async updateStatus(id: number, updateStatusDto: UpdateOrderStatusDto): Promise<Order> {
        const order = await this.findOne(id);
        order.status = updateStatusDto.status;
        return await this.ordersRepository.save(order);
    }
}
