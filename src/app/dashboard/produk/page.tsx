import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProdukPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Produk Saya</CardTitle>
        <CardDescription>Kelola semua produk Anda di sini.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Halaman manajemen produk akan segera hadir. Di sini Anda akan dapat melihat, menambah, mengedit, dan menghapus produk Anda.</p>
      </CardContent>
    </Card>
  );
}
