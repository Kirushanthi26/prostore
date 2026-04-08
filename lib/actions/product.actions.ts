import { prisma } from "@/lib/prisma";
import { Product } from "@/types";
import { LATEST_PRODUCTS_LIMIT } from "../constants";

export async function getLatestProducts(): Promise<Product[]> {
  const data = await prisma.product.findMany({
    take: LATEST_PRODUCTS_LIMIT,
    orderBy: {
      createdAt: "desc",
    },
  });

  return data.map((p) => ({
    ...p,
    price: p.price.toString(),
    rating: p.rating.toString(),
  }));
}
