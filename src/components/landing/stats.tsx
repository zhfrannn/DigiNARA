import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/shared/animated-counter";

const stats = [
  { value: 1000, label: "Pengrajin Terdaftar", suffix: "+" },
  { value: 50000, label: "Produk Terverifikasi", suffix: "+" },
  { value: 95, label: "Value ke Pengrajin", suffix: "%" },
  { value: 25, label: "Ekspor ke Negara", suffix: "" },
];

export function Stats() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center shadow-lg border-secondary/20">
              <CardHeader>
                <CardTitle className="font-headline text-3xl md:text-5xl font-extrabold text-secondary">
                  <AnimatedCounter target={stat.value} />
                  {stat.suffix}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm md:text-base text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
