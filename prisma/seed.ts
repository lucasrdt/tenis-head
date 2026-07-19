import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import { products } from "../lib/data/mock-products";
import { banners } from "../lib/data/mock-banners";

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL });
const db = new PrismaClient({ adapter });

async function main() {
  await db.productSize.deleteMany();
  await db.productImage.deleteMany();
  await db.product.deleteMany();
  await db.banner.deleteMany();

  for (const product of products) {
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
