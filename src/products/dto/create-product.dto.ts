import {
    IsNotEmpty,
    IsString,
    IsNumber,
    IsArray,
    IsOptional,
    Min,
} from 'class-validator';

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    price: number;

    @IsOptional()
    @IsNumber()
    categoryId?: number;

    @IsNotEmpty()
    @IsArray()
    @IsString({ each: true })
    sizes: string[];

    @IsNotEmpty()
    @IsArray()
    @IsString({ each: true })
    colors: string[];

    @IsOptional()
    @IsString()
    material?: string;

    @IsOptional()
    @IsString()
    brand?: string;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    stock: number;

    @IsNotEmpty()
    @IsString()
    sku: string;

    @IsNotEmpty()
    @IsString()
    imageUrl: string;
}
