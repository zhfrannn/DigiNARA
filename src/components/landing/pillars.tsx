import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Check, Globe, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "AI Authentication",
    description: "Setiap produk diverifikasi dengan AI visual recognition dan mendapat sertifikat digital yang tidak bisa dipalsukan.",
    features: [
      "Visual AI Pattern Recognition",
      "Blockchain-lite Certificate",
      "QR Code Traceability",
      "Fair Pricing Calculator",
    ],
    cta: "Lihat Cara Kerja",
  },
  {
    icon: BrainCircuit,
    title: "Asisten Budaya AI",
    description: "Teknologi AI yang membantu pengrajin tanpa perlu keahlian teknis - dari foto produk hingga konten marketing.",
    features: [
      "Voice-to-Content Generator",
      "Smart Photography Assistant",
      "Multi-Format Content Creator",
      "AI Business Plan Generator",
    ],
    cta: "Coba Tools Gratis",
  },
  {
    icon: Globe,
    title: "Pasar Global",
    description: "Jual langsung ke customer domestik dan internasional dengan komisi terendah dan tools lengkap.",
    features: [
      "Direct-to-Consumer (5% fee)",
      "International Multi-language",
      "Licensing Marketplace",
      "Micro-Investment Platform",
    ],
    cta: "Jelajahi Marketplace",
  },
];

export function Pillars() {
  return (
    <section id="features" className="py-16 md:py-24 bg-secondary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold">Tiga Pilar Utama ASLI BUDAYA</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Kami membangun ekosistem lengkap untuk memajukan budaya Indonesia.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <pillar.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl">{pillar.title}</CardTitle>
                <CardDescription>{pillar.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm">
                  {pillar.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">{pillar.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
