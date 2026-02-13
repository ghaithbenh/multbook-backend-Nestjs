import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilterProductDto } from './dto/filter-product.dto';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private productsRepository: Repository<Product>,
    ) { }

    async create(createProductDto: CreateProductDto): Promise<Product> {
        const product = this.productsRepository.create(createProductDto);
        return await this.productsRepository.save(product);
    }

    async findAll(filterDto: FilterProductDto): Promise<{
        data: Product[];
        total: number;
        page: number;
        limit: number;
    }> {
        const { categoryId, size, color, minPrice, maxPrice, search, page = 1, limit = 20 } = filterDto;

        const query = this.productsRepository.createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category');

        if (categoryId) {
            query.andWhere('product.categoryId = :categoryId', { categoryId });
        }

        if (size) {
            query.andWhere('product.sizes LIKE :size', { size: `%${size}%` });
        }

        if (color) {
            query.andWhere('product.colors LIKE :color', { color: `%${color}%` });
        }

        if (minPrice !== undefined) {
            query.andWhere('product.price >= :minPrice', { minPrice });
        }

        if (maxPrice !== undefined) {
            query.andWhere('product.price <= :maxPrice', { maxPrice });
        }

        if (search) {
            query.andWhere(
                '(product.name LIKE :search OR product.description LIKE :search OR product.brand LIKE :search)',
                { search: `%${search}%` }
            );
        }

        const skip = (page - 1) * limit;
        query.skip(skip).take(limit);

        const [data, total] = await query.getManyAndCount();

        return {
            data,
            total,
            page,
            limit,
        };
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.productsRepository.findOne({
            where: { id },
            relations: ['category'],
        });
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
        const product = await this.findOne(id);
        Object.assign(product, updateProductDto);
        return await this.productsRepository.save(product);
    }

    async updateStock(id: number, stock: number): Promise<Product> {
        const product = await this.findOne(id);
        product.stock = stock;
        return await this.productsRepository.save(product);
    }

    async remove(id: number): Promise<void> {
        const product = await this.findOne(id);
        await this.productsRepository.remove(product);
    }
}
