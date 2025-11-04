import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function KeuanganPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Keuangan</CardTitle>
        <CardDescription>Lacak pendapatan, atur pembayaran, dan lihat laporan keuangan.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Dashboard keuangan lengkap akan segera hadir. Anda akan dapat melihat rincian pendapatan, riwayat transaksi, dan mengatur preferensi pembayaran Anda.</p>
      </CardContent>
    </Card>
  );
}
