import { cacheLife } from "next/cache";
import type { Category, Product } from "@/lib/types";

const BASE_URL = "https://fakestoreapi.com";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Fake Store API ${path} failed: ${res.status}`);
  return res.json() as Promise<T>;
}

/** The full catalogue is 20 items, so one cached upstream call serves every page and filter. */
export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  return getJson<Product[]>("/products");
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  return getJson<Category[]>("/products/categories");
}
