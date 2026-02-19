'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell, Legend, AreaChart, Area } from "recharts"

const dailyData = [
  { date: "Mon", attendance: 85 },
  { date: "Tue", attendance: 92 },
  { date: "Wed", attendance: 88 },
  { date: "Thu", attendance: 95 },
  { date: "Fri", attendance: 91 },
  { date: "Sat", attendance: 78 },
  { date: "Sun", attendance: 93 },
]

const trendData = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    attendance: 80 + Math.random() * 15 - (i/5),
  }));

const pieData = [
  { name: "Present", value: 400, fill: "var(--color-present)" },
  { name: "Absent", value: 30, fill: "var(--color-absent)" },
  { name: "Late", value: 50, fill: "var(--color-late)" },
]

const chartConfig = {
  attendance: {
    label: "Attendance",
    color: "hsl(var(--primary))",
  },
  present: {
    label: "Present",
    color: "hsl(142.1 76.2% 42.2%)",
  },
  absent: {
    label: "Absent",
    color: "hsl(0 84.2% 60.2%)",
  },
  late: {
    label: "Late",
    color: "hsl(38.3 90.4% 55.1%)",
  },
} satisfies ChartConfig

export default function AttendanceCharts() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Today's Attendance</CardTitle>
                <CardDescription>Present vs. Absent vs. Late</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
                <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                    <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={80} cx="50%" cy="50%">
                        {pieData.map((entry) => (
                            <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Legend content={({ payload }) => (
                        <div className="flex justify-center flex-wrap gap-4 mt-4">
                        {payload?.map((entry) => (
                            <div key={`item-${entry.value}`} className="flex items-center gap-2 text-sm">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                            {entry.value} ({ (pieData.find(d => d.name === entry.value)?.value) })
                            </div>
                        ))}
                        </div>
                    )} />
                </ChartContainer>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Last 7 Days</CardTitle>
                <CardDescription>Daily attendance count</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-[250px] w-full">
                <BarChart data={dailyData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="attendance" fill="var(--color-attendance)" radius={4} />
                </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>30-Day Trend</CardTitle>
                <CardDescription>Attendance percentage over the last month</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-[250px] w-full">
                    <AreaChart data={trendData} accessibilityLayer margin={{ left: 12, right: 12 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `Day ${value}`} />
                        <YAxis domain={[60, 100]} tickFormatter={(value) => `${value}%`}/>
                        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                        <Area dataKey="attendance" type="natural" fill="var(--color-attendance)" fillOpacity={0.4} stroke="var(--color-attendance)" />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    </div>
  )
}
