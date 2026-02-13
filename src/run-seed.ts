import { DataSource } from 'typeorm';
import { databaseConfig } from './config/database.config';
import { seedCategories } from './seed';

async function runSeed() {
    const dataSource = new DataSource({
        ...databaseConfig,
        synchronize: true,
    } as any);

    try {
        await dataSource.initialize();
        console.log('📦 Database connected');

        await seedCategories(dataSource);

        await dataSource.destroy();
        console.log('✅ Seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error during seeding:', error);
        process.exit(1);
    }
}

runSeed();
