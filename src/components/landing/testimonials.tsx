import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const artisanTestimonials = [
  { id: "testimonial-artisan-1", name: "Ibu Wati", role: "Pengrajin Batik, Pekalongan", quote: "ASLI BUDAYA mengubah hidup saya. Sekarang produk saya bisa dikenal sampai ke Amerika dan Eropa. Pendapatan naik 300%!", impact: "Income naik 300%" },
  { id: "testimonial-artisan-2", name: "Pak Gede", role: "Pengukir Kayu, Bali", quote: "Tools AI-nya sangat membantu. Saya tidak perlu lagi pusing memikirkan foto dan deskripsi produk. Sangat mudah digunakan.", impact: "Hemat 10 jam/minggu" },
];

const buyerTestimonials = [
  { id: "testimonial-buyer-1", name: "Sarah Chen", role: "Kolektor Seni, Singapura", quote: "Saya suka fitur verifikasi AI. Saya jadi yakin produk yang saya beli asli dan berkualitas. Pengalaman belanja terbaik!", impact: "Pembelian ke-5" },
  { id: "testimonial-buyer-2", name: "David Miller", role: "Desainer Interior, USA", quote: "Kain tenunnya luar biasa. Prosesnya transparan, dan saya senang tahu sebagian besar uang saya langsung ke pengrajinnya.", impact: "Mendukung 3 Pengrajin" },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold">Apa Kata Mereka?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Cerita sukses dari para pengrajin dan pembeli di komunitas kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="font-headline text-2xl font-bold mb-6 text-center lg:text-left">Dari Pengrajin</h3>
            <div className="space-y-6">
              {artisanTestimonials.map((testimonial) => {
                const image = PlaceHolderImages.find(p => p.id === testimonial.id);
                return (
                  <Card key={testimonial.name} className="shadow-lg">
                    <CardContent className="p-6 flex gap-6 items-start">
                      {image && (
                         <Image src={image.imageUrl} alt={testimonial.name} width={80} height={80} className="rounded-full" data-ai-hint={image.imageHint} />
                      )}
                      <div>
                        <blockquote className="text-muted-foreground italic">"{testimonial.quote}"</blockquote>
                        <div className="mt-4">
                          <p className="font-bold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <p className="text-sm font-semibold text-accent mt-1">{testimonial.impact}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
          <div>
            <h3 className="font-headline text-2xl font-bold mb-6 text-center lg:text-left">Dari Pembeli</h3>
            <div className="space-y-6">
              {buyerTestimonials.map((testimonial) => {
                const image = PlaceHolderImages.find(p => p.id === testimonial.id);
                return (
                  <Card key={testimonial.name} className="shadow-lg">
                    <CardContent className="p-6 flex gap-6 items-start">
                      {image && (
                         <Image src={image.imageUrl} alt={testimonial.name} width={80} height={80} className="rounded-full" data-ai-hint={image.imageHint} />
                      )}
                      <div>
                        <blockquote className="text-muted-foreground italic">"{testimonial.quote}"</blockquote>
                        <div className="mt-4">
                          <p className="font-bold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <p className="text-sm font-semibold text-primary mt-1">{testimonial.impact}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
