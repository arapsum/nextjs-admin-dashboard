import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { ProductForm } from "@/components/layout/products/product-form";
// import { ProductForm } from "@/components/layout/product-form";
import { Button } from "@/components/ui";

export default function Page() {
  return (
    <main className="mx-auto max-w-7xl">
      <section className="py-4 space-y-6">
        <div className="flex gap-4 items-center">
          <Link href="/products">
            <Button variant="outline" className="rounded-full size-10">
              <ChevronLeft className="text-gray-700 dark:text-gray-300 size-6" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold leading-6 md:text-3xl">
            New Product
          </h1>
        </div>

        <section className="mx-auto sm:max-w-md md:max-w-2xl">
          <ProductForm />
        </section>
      </section>
    </main>
  );
}
