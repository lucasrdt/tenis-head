import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma/client";
import { products } from "../lib/data/mock-products";
import { banners } from "../lib/data/mock-banners";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const url = process.env.DIRECT_URL || "file:dev.db";
const adapter = new PrismaBetterSqlite3({ url });
const db = new PrismaClient({ adapter });

const UNSPLASH_IMAGES = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80", // Red Nike
  "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80", // Green Nike
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80", // Colorful High top
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80", // Beige Nike
  "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80", // White/Grey Puma
  "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80", // Studio Black/Green Trainer
  "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&auto=format&fit=crop&q=80", // Yellow Vans
  "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=80", // Sporty runner
  "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=600&auto=format&fit=crop&q=80", // White runner
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&auto=format&fit=crop&q=80", // Black Nike
  "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&auto=format&fit=crop&q=80", // White/Red runner
  "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&auto=format&fit=crop&q=80"  // Leather Sneaker
];

async function main() {
  await db.productSize.deleteMany();
  await db.productImage.deleteMany();
  await db.product.deleteMany();
  await db.banner.deleteMany();

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const firstImg = product.images[0]?.url;
    const imageUrl = (firstImg && firstImg.startsWith("http")) 
      ? firstImg 
      : UNSPLASH_IMAGES[i % UNSPLASH_IMAGES.length];
    
    await db.product.create({
      data: {
        id: product.id,
        name: product.name,
        brand: product.brand,
        category: product.category,
        description: product.description,
        price: product.price,
        salePrice: product.salePrice,
        isFeatured: product.isFeatured,
        isNew: product.isNew,
        isSale: product.isSale,
        isActive: product.isActive,
        images: {
          create: [{ url: imageUrl, order: 0 }]
        },
        sizes: {
          create: product.sizes.map((size) => ({
            size: size.size,
            stock: size.stock,
          })),
        },
      },
    });
  }

  for (const banner of banners) {
    await db.banner.create({
      data: {
        id: banner.id,
        title: banner.title,
        subtitle: banner.subtitle,
        linkUrl: banner.linkUrl,
        linkLabel: banner.linkLabel,
        order: banner.order,
        isActive: banner.isActive,
      },
    });
  }

  console.log(`Seeded ${products.length} products and ${banners.length} banners.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
