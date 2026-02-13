import { DataSource } from 'typeorm';
import { Category } from './entities/category.entity';

const categories = [
    {
        name: 'Winter',
        slug: 'winter',
        description: 'Clothing perfect for cold winter weather',
    },
    {
        name: 'Summer',
        slug: 'summer',
        description: 'Light and breathable clothing for hot summer days',
    },
    {
        name: 'Autumn',
        slug: 'autumn',
        description: 'Comfortable clothing for the autumn season',
    },
    {
        name: 'Spring',
        slug: 'spring',
        description: 'Fresh and stylish clothing for springtime',
    },
    {
        name: 'Rainy',
        slug: 'rainy',
        description: 'Weather-resistant clothing for rainy and cloudy days',
    },
    {
        name: 'Sunny',
        slug: 'sunny',
        description: 'Bright and comfortable clothing for sunny weather',
    },
];

export async function seedCategories(dataSource: DataSource) {
    const categoryRepository = dataSource.getRepository(Category);

    for (const categoryData of categories) {
        const exists = await categoryRepository.findOne({
            where: { slug: categoryData.slug },
        });

        if (!exists) {
            const category = categoryRepository.create(categoryData);
            await categoryRepository.save(category);
            console.log(`✅ Created category: ${categoryData.name}`);
        } else {
            console.log(`ℹ️  Category already exists: ${categoryData.name}`);
        }
    }

    console.log('🌱 Categories seeding completed!');
}
