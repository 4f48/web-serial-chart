import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useStore } from "@nanostores/react";
import { $data } from "@/lib";

const chartConfig = {
  wavelength: {
    label: "Wavelength",
  },
  value: {
    label: "Intensity",
  },
} satisfies ChartConfig;

export default function Chart() {
  const data = useStore($data);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fényspektrum</CardTitle>
        <CardDescription>
          AS7341 tízcsatornás spektrofotométer mérései
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{ right: 12, left: 12 }}
          >
            <defs>
              <linearGradient id="colorMonths" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="oklch(0.54 0.25 293)" />
                <stop offset="12.5%" stopColor="oklch(0.55 0.22 263)" />
                <stop offset="25%" stopColor="oklch(0.61 0.11 222)" />
                <stop offset="37.5%" stopColor="oklch(0.60 0.13 163)" />
                <stop offset="50%" stopColor="oklch(0.63 0.17 149)" />
                <stop offset="62.5%" stopColor="oklch(0.68 0.14 76)" />
                <stop offset="75%" stopColor="oklch(0.65 0.19 41)" />
                <stop offset="87.5%" stopColor="oklch(0.58 0.22 27)" />
                <stop offset="100%" stopColor="oklch(1 0 0)" />
              </linearGradient>
            </defs>
            <CartesianGrid />
            <XAxis
              dataKey="wavelength"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <YAxis
              domain={[0, 70000]}
              ticks={[0, 10000, 20000, 30000, 40000, 50000, 60000, 70000]}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="url(#colorMonths)"
              fillOpacity={0.3}
              fill="url(#colorMonths)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
