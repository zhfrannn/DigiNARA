import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatCurrency } from '@/lib/utils';
import { Button } from '../ui/button';

const products = [
  { id: 'featured-product-1', name: "Batik Tulis Mega Mendung", artisan: "Ibu Siti", location: "Cirebon", price: 750000 },
  { id: 'featured-product-2', name: "Ukiran Kayu Jepara", artisan: "Bapak Budi", location: "Jepara", price: 1200000 },
  { id: 'featured-product-3', name: "Keramik Kasongan", artisan: "Studio Gerabah", location: "Yogyakarta", price: 350000 },
  { id: 'featured-product-4', name: "Tas Anyaman Rotan", artisan: "Desa Pengrajin Bali", location: "Bali", price: 450000 },
  { id: 'featured-product-5', name: "Kalung Perak Celuk", artisan: "Celuk Silver", location: "Bali", price: 950000 },
  { id: 'featured-product-6', name: "Kain Tenun Sumba", artisan: "Mama Rosa", location: "Sumba", price: 2500000 },
];

export function FeaturedProducts() {
  return (
    <section id="products" className="py-16 md:py-24 bg-secondary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold">Produk Unggulan</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Jelajahi karya otentik dari para pengrajin terbaik di seluruh Indonesia.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {products.map((product) => {
              const placeholder = PlaceHolderImages.find(p => p.id === product.id);
              return (
                <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                      <CardContent className="p-0">
                        <div className="relative">
                          {placeholder && (
                            <Image
                              src={placeholder.imageUrl}
                              alt={product.name}
                              width={400}
                              height={300}
                              className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
                              data-ai-hint={placeholder.imageHint}
                            />
                          )}
                           <Badge className="absolute top-3 left-3 bg-green-500 text-white">AI Verified ✓</Badge>
                           <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                             <Button size="sm" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">Lihat Cepat</Button>
                           </div>
                        </div>
                        <div className="p-4">
                          <p className="text-sm text-muted-foreground">{product.artisan} - {product.location}</p>
                          <h3 className="text-lg font-bold mt-1 truncate">{product.name}</h3>
                          <div className="mt-2 flex justify-between items-center">
                            <p className="text-xl font-headline font-bold text-primary">{formatCurrency(product.price)}</p>
                             <p className="text-xs text-green-600 font-semibold">95% to Artisan</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
