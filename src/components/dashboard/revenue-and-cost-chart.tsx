"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "A chart depicting revenue and cost over time";

const chartData = [
  { month: "January", revenue: 125000, cost: 100000 },
  { month: "February", revenue: 130000, cost: 110000 },
  { month: "March", revenue: 120000, cost: 100000 },
  { month: "April", revenue: 135000, cost: 115000 },
  { month: "May", revenue: 140000, cost: 120000 },
  { month: "June", revenue: 145000, cost: 125000 },
  { month: "July", revenue: 150000, cost: 130000 },
  { month: "August", revenue: 155000, cost: 135000 },
  { month: "September", revenue: 160000, cost: 140000 },
  { month: "October", revenue: 165000, cost: 145000 },
  { month: "November", revenue: 170000, cost: 150000 },
  { month: "December", revenue: 175000, cost: 155000 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-7)",
  },
  cost: {
    label: "Cost",
    color: "var(--chart-6)",
  },
} satisfies ChartConfig;

export function RevenueAndCostChart() {
  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("revenue");

  const total = React.useMemo(
    () => ({
      revenue: chartData.reduce((acc, curr) => acc + curr.revenue, 0),
      cost: chartData.reduce((acc, curr) => acc + curr.cost, 0),
    }),
    [],
  );

  return (
    <Card className="py-0">
      <CardHeader className="flex flex-col items-stretch border-b p-0! sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:py-0!">
          <CardTitle>Revenue and Cost</CardTitle>
          <CardDescription>Showing revenue and cost per month</CardDescription>
        </div>
        <div className="flex">
          {["revenue", "cost"].map((key) => {
            const chart = key as keyof typeof chartConfig;
            return (
              <button
                type="button"
                key={chart}
                data-active={activeChart === chart}
                onClick={() => setActiveChart(chart)}
                className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
              >
                <span className="text-xs text-muted-foreground">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg font-bold leading-none sm:text-3xl">
                  {total[key as keyof typeof total]}
                </span>
              </button>
            );
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="w-full aspect-auto h-62.5"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent className="w-37.5" indicator="line" />
              }
            />
            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
            <Bar dataKey="cost" fill="var(--color-cost)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
