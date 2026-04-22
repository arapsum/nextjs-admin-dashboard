"use client";

import {
  CircleDollarSign,
  ClipboardPenIcon,
  PlusIcon,
  ReceiptEuro,
  Users,
} from "lucide-react";
import type { ElementType } from "react";
import products from "@/data/products";
import { cn } from "@/lib/utils";
import { Button, Card, CardContent } from "../ui";
import { ProductsTable } from "./products-table";
import Link from "next/link";

const stats: {
  id: number;
  title: string;
  icon: ElementType;
  value: string | number;
  change: string;
}[] = [
  {
    id: 1,
    title: "Gross Sales",
    value: Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(1989500),
    change: "+14.5%",
    icon: CircleDollarSign,
  },
  {
    id: 2,
    title: "Number of Orders",
    value: "12500",
    change: "+9.5%",
    icon: ClipboardPenIcon,
  },
  {
    id: 3,
    title: "New Customers",
    value: "2500",
    change: "+13.25",
    icon: Users,
  },
  {
    id: 4,
    title: "Refunds",
    value: Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(25000),
    change: "-7.74",
    icon: ReceiptEuro,
  },
];

export function ProductCatalogue() {
  return (
    <div className="py-6 px-4 space-y-8 w-full h-full bg-white sm:px-6 md:px-8 lg:px-10 dark:bg-black">
      <section className="flex justify-between items-center w-full">
        <h1 className="text-2xl font-bold tracking-wide leading-6 md:text-3xl">
          Products
        </h1>

        <div className="flex gap-2 items-center md:gap-4">
          <Link href="/products/add">
            <Button
              variant="default"
              className="flex gap-2 items-center py-2 px-2.5 rounded-lg md:py-3 md:px-4"
            >
              <PlusIcon className="size-4" />
              <span className="hidden text-sm lg:block">Add Product</span>
            </Button>
          </Link>
        </div>
      </section>

      <main className="space-y-10">
        <section className="flex justify-center items-center bg-white dark:bg-black">
          <div className="grid grid-cols-1 gap-px mx-auto rounded-sm sm:grid-cols-2 lg:grid-cols-4 bg-border">
            {stats.map((stat, index) => (
              <Card
                key={stat.id}
                className={cn(
                  "rounded-none border-0 shadow-none py-0",
                  index === 0 && "rounded-l-xl",
                  index === stats.length - 1 && "rounded-r-sm",
                )}
              >
                <CardContent className="flex flex-wrap gap-y-2 gap-x-4 justify-between items-baseline p-4 sm:p-6">
                  <div className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </div>
                  <div
                    className={cn(
                      "tabular-nums text-xs font-medium",
                      !stat.change.startsWith("-")
                        ? "text-green-800 dark:text-green-400"
                        : "text-red-800 dark:text-red-400",
                    )}
                  >
                    {stat.change}
                  </div>
                  <div className="flex-none w-full text-3xl font-medium tabular-nums tracking-tight text-foreground">
                    {stat.value}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <ProductsTable
            data={products}
            onSave={(updated) => {
              console.log(`Updated ${updated.model}`);
            }}
          />
        </section>
      </main>
    </div>
  );
}
