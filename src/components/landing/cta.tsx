import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

function BatikPattern() {
  return (
    <svg width="100%" height="100%" className="absolute inset-0 z-0 opacity-5 text-secondary">
      <defs>
        <pattern id="batik" patternUnits="userSpaceOnUse" width="50" height="50">
          <path d="M25 0 V50 M0 25 H50" stroke="currentColor" strokeWidth="1" />
          <path d="M12.5 12.5 L37.5 37.5 M12.5 37.5 L37.5 12.5" stroke="currentColor" strokeWidth="1" />
          <circle cx="25" cy="25" r="5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#batik)" />
    </svg>
  );
}


export function Cta() {
  const artisanBenefits = ["Jangkau pasar global", "Manfaatkan tools AI canggih", "Komisi hanya 5%"];
  const buyerBenefits = ["Temukan produk asli terverifikasi", "Dukung pengrajin lokal secara langsung", "Jelajahi kekayaan budaya Indonesia"];
  
  return (
    <section className="relative py-16 md:py-24 bg-secondary/10 overflow-hidden">
      <BatikPattern />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold">Siap Bergabung dengan Revolusi Budaya Digital?</h2>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-background/80 backdrop-blur-sm p-8 rounded-lg shadow-xl border border-primary/20 text-center flex flex-col">
            <h3 className="font-headline text-2xl font-bold mb-4">Saya Pengrajin</h3>
            <ul className="space-y-2 text-muted-foreground text-left mb-6 flex-grow">
              {artisanBenefits.map(benefit => (
                <li key={benefit} className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" className="w-full">Mulai Jual Karyamu</Button>
          </div>
          <div className="bg-background/80 backdrop-blur-sm p-8 rounded-lg shadow-xl border border-accent/20 text-center flex flex-col">
            <h3 className="font-headline text-2xl font-bold mb-4">Saya Pembeli</h3>
             <ul className="space-y-2 text-muted-foreground text-left mb-6 flex-grow">
              {buyerBenefits.map(benefit => (
                <li key={benefit} className="flex items-start">
                  <Check className="h-5 w-5 text-accent mr-2 flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">Jelajahi Marketplace</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
