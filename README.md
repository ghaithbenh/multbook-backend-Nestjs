# E-commerce Backend API for Clothes

A NestJS-based e-commerce backend API designed for a clothing store mobile application with weather-based categories and phone number ordering.

## Features

- 🌤️ **Weather-Based Categories**: Winter, Summer, Autumn, Spring, Rainy, Sunny
- 👕 **Product Management**: Full CRUD operations with sizes, colors, stock management
- 📱 **Phone-Based Ordering**: No user accounts needed - customers order with phone numbers
- 🔍 **Advanced Search**: Filter by category, size, color, price range
- 📦 **Order Management**: Track orders by phone number, order ID, and status
- 💾 **SQLite Database**: Simple file-based database for easy deployment

## Tech Stack

- **Framework**: NestJS
- **Database**: SQLite with TypeORM
- **Validation**: class-validator, class-transformer
- **Language**: TypeScript

## Installation

```bash
# Install dependencies (already done)
npm install
```

## Running the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run start:prod
```

The API will be available at `http://localhost:3000`

## Seeding Initial Data

To populate the database with weather-based categories:

```bash
npx ts-node src/run-seed.ts
```

This will create the following categories:
- Winter
- Summer
- Autumn
- Spring
- Rainy (cloudy/rainy weather)
- Sunny (no rain)

## API Endpoints

### Categories

- `GET /categories` - List all categories
- `GET /categories/:id` - Get category details
- `POST /categories` - Create category
- `PATCH /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

### Products

- `GET /products` - List products with filters
  - Query params: `categoryId`, `size`, `color`, `minPrice`, `maxPrice`, `search`, `page`, `limit`
- `GET /products/:id` - Get product details
- `POST /products` - Create product
- `PATCH /products/:id` - Update product
- `PATCH /products/:id/stock` - Update product stock
- `DELETE /products/:id` - Delete product

### Orders

- `POST /orders` - Create order (requires `customerPhone`, `items`)
- `GET /orders` - List all orders (paginated)
- `GET /orders/phone/:phoneNumber` - Get orders by phone number
- `GET /orders/:id` - Get order details
- `PATCH /orders/:id/status` - Update order status

## Example Requests

### Create Product

```json
POST /products
{
  "name": "Winter Jacket",
  "description": "Warm and waterproof winter jacket",
  "price": 89.99,
  "categoryId": 1,
  "sizes": ["S", "M", "L", "XL"],
  "colors": ["Black", "Navy", "Gray"],
  "material": "Polyester",
  "brand": "WinterWear",
  "stock": 50,
  "sku": "WJ-001",
  "imageUrls": []
}
```

### Create Order

```json
POST /orders
{
  "customerPhone": "+1234567890",
  "customerName": "John Doe",
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "size": "M",
      "color": "Black"
    }
  ],
  "shippingAddress": "123 Main St, City, Country",
  "notes": "Please call before delivery"
}
```

### Search Products

```
GET /products?categoryId=1&size=M&minPrice=50&maxPrice=150&search=jacket&page=1&limit=10
```

## Database

The SQLite database file (`ecommerce.db`) will be created automatically when you first run the application. All tables are created automatically using TypeORM's synchronize feature.

### Entities

- **Category**: Weather-based clothing categories
- **Product**: Clothing items with sizes, colors, stock
- **Order**: Customer orders with phone numbers
- **OrderItem**: Individual items in orders
- **Cart**: Optional shopping cart (not required for ordering)
- **CartItem**: Items in shopping carts

## Order Status Workflow

Orders go through these statuses:
- `pending` - Order received
- `processing` - Being prepared
- `shipped` - Sent to customer
- `delivered` - Received by customer
- `cancelled` - Order cancelled

## Notes

- **No Authentication**: This API is designed to work with a Kotlin mobile app that handles authentication locally with SQLite
- **Image URLs**: Product images should be added by uploading images to a storage service and updating the `imageUrls` array
- **CORS**: Enabled for mobile app integration
- **Validation**: Global validation pipes ensure data integrity
- **Stock Management**: Automatically decreases stock when orders are placed

## Development Commands

```bash
# Format code
npm run format

# Lint code
npm run lint

# Run tests
npm run test

# Build for production
npm run build
```

## License

UNLICENSED
