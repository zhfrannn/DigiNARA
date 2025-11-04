import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { UserPlus, ScanLine, Store, CircleDollarSign, Rocket, Search, QrCode, ShieldCheck, Truck, Heart } from "lucide-react";

const artisanSteps = [
  { icon: UserPlus, title: "Daftar & Upload Produk" },
  { icon: ScanLine, title: "AI Verifikasi & Generate Konten" },
  { icon: Store, title: "Produk Live di Marketplace" },
  { icon: CircleDollarSign, title: "Terima Pembayaran Langsung" },
  { icon: Rocket, title: "Expand Global & Digital" },
];

const buyerSteps = [
  { icon: Search, title: "Browse Produk Terverifikasi" },
  { icon: QrCode, title: "Scan QR Lihat Authenticity" },
  { icon: ShieldCheck, title: "Checkout Aman" },
  { icon: Truck, title: "Track Real-time" },
  { icon: Heart, title: "Review & Join Community" },
];

function Stepper({ steps, title }: { steps: typeof artisanSteps; title: string }) {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-center">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" aria-hidden="true"></div>
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col md:flex-row items-center gap-4 md:gap-8 mb-8 last:mb-0">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                <step.icon className="h-8 w-8" />
              </div>
              <div className={cn(
                "flex-1 text-center md:text-left",
                index % 2 !== 0 && "md:text-right"
              )}>
                <p className="text-sm font-semibold text-primary">Langkah {index + 1}</p>
                <h3 className="font-bold text-lg">{step.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}


export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold">Bagaimana Cara Kerjanya?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Proses yang mudah dan transparan untuk pengrajin dan pembeli.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Stepper steps={artisanSteps} title="Untuk Pengrajin" />
          <Stepper steps={buyerSteps} title="Untuk Pembeli" />
        </div>
      </div>
    </section>
  );
}
