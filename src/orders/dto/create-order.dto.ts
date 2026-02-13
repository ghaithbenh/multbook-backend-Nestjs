import {
    IsNotEmpty,
    IsString,
    IsArray,
    IsOptional,
    ValidateNested,
    IsNumber,
    Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class OrderItemDto {
    @IsNotEmpty()
    @IsNumber()
    productId: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(1)
    quantity: number;

    @IsNotEmpty()
    @IsString()
    size: string;

    @IsNotEmpty()
    @IsString()
    color: string;
}

export class CreateOrderDto {
    @IsNotEmpty()
    @IsString()
    customerPhone: string;

    @IsOptional()
    @IsString()
    customerName?: string;

    @IsNotEmpty()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => OrderItemDto)
    items: OrderItemDto[];

    @IsOptional()
    @IsString()
    shippingAddress?: string;

    @IsOptional()
    @IsString()
    notes?: string;
}
