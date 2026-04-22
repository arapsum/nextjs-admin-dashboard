"use client";

import { Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const salesDescription = "A chart showing sales by category";

const chartData = [
  { category: "laptops", sales: 553, fill: "var(--color-laptops)" },
  { category: "phones", sales: 452, fill: "var(--color-phones)" },
  { category: "watches", sales: 125, fill: "var(--color-watches)" },
  { category: "accessories", sales: 202, fill: "var(--color-accessories)" },
  { category: "tablets", sales: 65, fill: "var(--color-tablets)" },
];

const chartConfig = {
  sales: {
    label: "Category",
  },
  laptops: {
    label: "Laptops",
    color: "var(--chart-1)",
  },
  phones: {
    label: "Phones",
    color: "var(--chart-2)",
  },
  watches: {
    label: "Watches",
    color: "var(--chart-3)",
  },
  accessories: {
    label: "Accessories",
    color: "var(--chart-4)",
  },
  tablets: {
    label: "Tablets",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

export function SalesCategoryChart() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Sales by Category</CardTitle>
        <CardDescription>January - December 2025</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-75"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="sales"
              nameKey="category"
              innerRadius={60}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-y-2 gap-x-4 justify-center pt-4">
        {Object.entries(chartConfig)
          .filter(([key]) => key !== "sales")
          .map(([key, config]) => (
            <div
              key={key}
              className="flex gap-1.5 items-center text-sm text-muted-foreground"
            >
              <span
                className="rounded-full size-2"
                style={{ backgroundColor: config.color }}
              />
              {"label" in config && config.label}
            </div>
          ))}
      </CardFooter>
    </Card>
  );
}
