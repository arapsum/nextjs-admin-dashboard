import {
  DashboardHeader,
  DashboardStats,
  OrderStatus,
  orderColumns,
  RevenueAndCostChart,
  SalesByBrand,
  SalesCategoryChart,
} from "@/components/dashboard";
import { productColumns } from "@/components/dashboard/products-column";
import { DataTable } from "@/components/data-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { recentOrders } from "@/data/orders";
import { topSellingProducts } from "@/data/products";

export default function Home() {
  return (
    <div className="py-6 px-4 space-y-8 bg-white sm:px-6 md:px-8 lg:px-10 dark:bg-black">
      <DashboardHeader />
      <DashboardStats />
      <RevenueAndCostChart />
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[3fr_5fr]">
        <SalesByBrand />
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[2fr_3fr]">
          <SalesCategoryChart />
          <OrderStatus />
        </section>
      </section>
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[3fr_2fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Most recent orders received</CardDescription>
          </CardHeader>
          <CardContent className="pb-0">
            <DataTable
              columns={orderColumns}
              data={recentOrders}
              placeholder="Filter orders..."
              pageSize={5}
              filter={["customer", "product", "status"]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
            <CardDescription>Best selling products</CardDescription>
          </CardHeader>
          <CardContent className="pb-0">
            <DataTable
              columns={productColumns}
              data={topSellingProducts}
              placeholder="Filter products..."
              pageSize={5}
              filter={["name"]}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
