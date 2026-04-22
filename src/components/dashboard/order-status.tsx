"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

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
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const orderDescription = "A stacked bar chart with a legend";

const chartData = [
  {
    month: "January",
    shipped: 186,
    processing: 80,
    delivered: 250,
    returned: 22,
  },
  {
    month: "February",
    shipped: 305,
    processing: 200,
    delivered: 315,
    returned: 32,
  },
  {
    month: "March",
    shipped: 237,
    processing: 120,
    delivered: 190,
    returned: 12,
  },
  {
    month: "April",
    shipped: 73,
    processing: 190,
    delivered: 350,
    returned: 36,
  },
  { month: "May", shipped: 209, processing: 130, delivered: 270, returned: 10 },
  { month: "June", shipped: 214, processing: 140, delivered: 450, returned: 3 },
];

const chartConfig = {
  shipped: {
    label: "Shipped",
    color: "var(--chart-9)",
  },
  processing: {
    label: "Processing",
    color: "var(--chart-8)",
  },
  delivered: {
    label: "Delivered",
    color: "var(--chart-3)",
  },
  returned: {
    label: "Returned",
    color: "var(--chart-6)",
  },
} satisfies ChartConfig;

export function OrderStatus() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Order Status</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="w-full h-75 aspect-auto"
        >
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar
              dataKey="shipped"
              stackId="a"
              fill="var(--color-shipped)"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="processing"
              stackId="a"
              fill="var(--color-processing)"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="returned"
              stackId="a"
              fill="var(--color-returned)"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="delivered"
              stackId="a"
              fill="var(--color-delivered)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-y-2 gap-x-4 justify-center pt-4">
        {Object.entries(chartConfig).map(([key, config]) => (
          <div
            key={key}
            className="flex gap-1.5 items-center text-sm text-muted-foreground"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: config.color }}
            />
            {"label" in config && config.label}
          </div>
        ))}
      </CardFooter>
    </Card>
  );
}
