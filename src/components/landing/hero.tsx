import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  const heroIllustration = PlaceHolderImages.find(p => p.id === 'hero-illustration');

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-background via-secondary/10 to-background">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-4 md:px-6 py-24 md:py-32">
        <div className="flex flex-col gap-6 relative z-10">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter">
            Budaya Indonesia, <br /> Asli & Berdaya
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Platform yang memverifikasi keaslian produk budaya, memberdayakan pengrajin dengan AI, dan menghubungkan mereka ke pasar global.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/dashboard">Daftar Sebagai Pengrajin</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#products">Mulai Belanja</Link>
            </Button>
          </div>
          <div className="mt-6 flex gap-4 flex-wrap">
            <Badge variant="secondary" className="text-sm py-1 px-3 shadow-md">AI Verified</Badge>
            <Badge variant="secondary" className="text-sm py-1 px-3 shadow-md">95% ke Pengrajin</Badge>
            <Badge variant="secondary" className="text-sm py-1 px-3 shadow-md">Go Global</Badge>
          </div>
        </div>
        <div className="relative h-64 md:h-auto">
          {heroIllustration && (
            <Image
              src={heroIllustration.imageUrl}
              alt={heroIllustration.description}
              width={800}
              height={600}
              data-ai-hint={heroIllustration.imageHint}
              className="rounded-lg object-cover shadow-2xl"
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
