import { NextResponse, type NextRequest } from "next/server";
import { getProductsPage } from "@/lib/api/products";

const MAX_LIMIT = 50;
/** Dev only: the upstream list is cached, so pages return in milliseconds. A delay makes the loading state visible. */
const DEV_LATENCY_MS = process.env.NODE_ENV === "development" ? 600 : 0;

function toInt(value: string | null, fallback: number) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 ? n : fallback;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const category = params.get("category") || undefined;
  const offset = toInt(params.get("offset"), 0);
  const limit = Math.min(Math.max(toInt(params.get("limit"), 6), 1), MAX_LIMIT);

  try {
    if (DEV_LATENCY_MS) await new Promise((r) => setTimeout(r, DEV_LATENCY_MS));
    return NextResponse.json(await getProductsPage({ category, offset, limit }));
  } catch {
    return NextResponse.json({ error: "Failed to load products" }, { status: 502 });
  }
}
