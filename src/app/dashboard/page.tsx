import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Star, Package, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";

const quickStats = [
  { title: "Total Produk", value: "125", icon: Package },
  { title: "Produk Terjual (Bulan ini)", value: "32", icon: TrendingUp },
  { title: "Pendapatan Bulan Ini", value: formatCurrency(12500000), icon: TrendingUp },
  { title: "Rating", value: "4.8 (120 reviews)", icon: Star },
];

const recentActivities = [
    { type: "Pesanan Baru", description: "Pesanan #1234 untuk Batik Mega Mendung", time: "5 menit lalu", status: "success" },
    { type: "Ulasan Baru", description: "Bintang 5 dari Sarah C. untuk Ukiran Kayu", time: "1 jam lalu", status: "info" },
    { type: "Permintaan Lisensi", description: "Permintaan lisensi untuk motif 'Kawung'", time: "3 jam lalu", status: "warning" },
    { type: "Investasi", description: "Dana investasi Rp 5.000.000 diterima", time: "1 hari lalu", status: "success" },
]

export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
           <RevenueChart />
        </div>
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
               <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm">Upload Produk Baru</Button>
                <Button size="sm" variant="outline">Buat Konten dengan AI</Button>
                <Button size="sm" variant="outline">Cek Pesanan Baru</Button>
                <Button size="sm" variant="outline">Ajukan Investasi</Button>
            </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Aktivitas</TableHead>
                            <TableHead>Waktu</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentActivities.map((activity, index) => (
                            <TableRow key={index}>
                                <TableCell>
                                    <div className="font-medium">
                                        <Badge variant={activity.status === 'success' ? 'default' : activity.status === 'warning' ? 'destructive' : 'secondary'} className="mr-2 capitalize">{activity.type}</Badge>
                                        {activity.description}
                                    </div>
                                </TableCell>
                                <TableCell className="text-right text-muted-foreground text-xs">{activity.time}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
