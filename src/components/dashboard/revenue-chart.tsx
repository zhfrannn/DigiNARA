"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { month: "Jan", physical: 186, digital: 80, licensing: 30 },
  { month: "Feb", physical: 305, digital: 200, licensing: 50 },
  { month: "Mar", physical: 237, digital: 120, licensing: 60 },
  { month: "Apr", physical: 73, digital: 190, licensing: 20 },
  { month: "May", physical: 209, digital: 130, licensing: 80 },
  { month: "Jun", physical: 214, digital: 140, licensing: 90 },
]

export function RevenueChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tren Pendapatan</CardTitle>
        <CardDescription>6 bulan terakhir</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="month"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `Rp${value}k`}
                />
                <Tooltip content={<ChartTooltipContent />} />
                <Bar dataKey="physical" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} name="Produk Fisik" />
                <Bar dataKey="digital" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} name="Produk Digital" />
                <Bar dataKey="licensing" fill="var(--color-chart-3)" radius={[4, 4, 0, 0]} name="Lisensi" />
            </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
