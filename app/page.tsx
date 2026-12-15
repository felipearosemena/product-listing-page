import { Suspense } from "react";
import { ProductListing } from "@/components/ProductListing";
import { Message, SkeletonGrid } from "@/components/States";
import { getCategories } from "@/lib/api/fakestore";
import { DEFAULT_COLUMNS } from "@/lib/grid/columns";
import { PAGE_SIZE } from "@/lib/constants";

async function Listing() {
  const categories = await getCategories().catch(() => null);
  if (!categories) return <Message title="The store is unavailable right now. Please refresh to try again." />;
  return <ProductListing categories={categories} />;
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Shop all products</h1>
      <Suspense fallback={<SkeletonGrid columns={DEFAULT_COLUMNS} count={PAGE_SIZE} />}>
        <Listing />
      </Suspense>
    </main>
  );
}
