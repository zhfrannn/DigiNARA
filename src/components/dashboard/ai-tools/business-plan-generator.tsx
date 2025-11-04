"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { FileText, Loader2, Sparkles, Copy } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { generateBusinessPlan } from "@/ai/flows/generate-business-plan";
import type { GenerateBusinessPlanOutput } from "@/ai/flows/generate-business-plan";

const formSchema = z.object({
  productName: z.string().min(3, "Nama produk minimal 3 karakter."),
  productDescription: z.string().min(20, "Deskripsi produk minimal 20 karakter."),
  fundingNeeded: z.coerce.number().min(100000, "Minimal pendanaan Rp 100.000."),
  timeline: z.coerce.number().min(1, "Minimal timeline 1 bulan.").max(60, "Maksimal timeline 60 bulan."),
  targetMarket: z.enum(['Domestic', 'International', 'Both']),
  productionCapacityPerMonth: z.coerce.number().min(1, "Minimal kapasitas produksi 1 unit."),
});

export function BusinessPlanGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<GenerateBusinessPlanOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: "",
      productDescription: "",
      fundingNeeded: 5000000,
      timeline: 6,
      targetMarket: "Both",
      productionCapacityPerMonth: 100,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedPlan(null);
    try {
      const result = await generateBusinessPlan(values);
      setGeneratedPlan(result);
      toast({
        title: "Sukses!",
        description: "Business plan berhasil dibuat.",
      });
    } catch (error) {
      console.error("Error generating business plan:", error);
      toast({
        title: "Gagal Membuat Business Plan",
        description: "Gagal membuat business plan. Silakan coba lagi.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast({
      title: "Tersalin!",
      description: "Konten disalin ke clipboard.",
    });
  };

  return (
    <AccordionItem value="business-plan-generator" className="bg-card border rounded-lg">
      <AccordionTrigger className="hover:no-underline p-4 text-left">
          <div className="flex items-start md:items-center gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg mt-1 md:mt-0">
                  <FileText className="w-6 h-6 text-secondary" />
              </div>
              <div>
                  <p className="font-headline text-lg font-semibold">AI Business Plan Generator</p>
                  <p className="text-sm text-muted-foreground font-normal">Buat business plan profesional dalam 10 menit.</p>
              </div>
          </div>
      </AccordionTrigger>
      <AccordionContent className="p-4 pt-0">
        <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <div>
                <Card className="border-none shadow-none">
                    <CardHeader className="px-2">
                        <CardTitle className="font-headline">Informasi Proyek</CardTitle>
                        <CardDescription>Isi detail proyek Anda untuk dibuatkan business plan oleh AI.</CardDescription>
                    </CardHeader>
                    <CardContent className="px-2">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="productName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nama Produk/Proyek</FormLabel>
                                            <FormControl><Input placeholder="Contoh: Batik Tulis Premium 'Sido Asih'" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="productDescription"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Deskripsi Produk</FormLabel>
                                            <FormControl><Textarea placeholder="Jelaskan keunikan, bahan, dan proses pembuatan produk Anda." {...field} rows={4} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="grid md:grid-cols-2 gap-4">
                                     <FormField
                                        control={form.control}
                                        name="fundingNeeded"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Pendanaan Dibutuhkan (Rp)</FormLabel>
                                                <FormControl><Input type="number" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="timeline"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Timeline (Bulan)</FormLabel>
                                                <FormControl><Input type="number" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="targetMarket"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Target Pasar</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Pilih target pasar" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="Domestic">Domestik</SelectItem>
                                                    <SelectItem value="International">Internasional</SelectItem>
                                                    <SelectItem value="Both">Domestik & Internasional</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="productionCapacityPerMonth"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Kapasitas Produksi / Bulan</FormLabel>
                                                <FormControl><Input type="number" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <Button type="submit" disabled={isLoading} className="w-full">
                                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                                    Generate Business Plan
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
            {/* Results */}
            <div className="h-full">
            {isLoading && (
              <div className="flex flex-col h-full items-center justify-center p-8 border-2 border-dashed rounded-lg space-y-4 text-center">
                <Loader2 className="w-12 h-12 animate-spin text-secondary" />
                <p className="font-semibold">AI sedang menyusun business plan...</p>
                <p className="text-sm text-muted-foreground">Ini akan menjadi dasar yang kuat untuk pengajuan investasi Anda.</p>
              </div>
            )}
            {generatedPlan && (
                <Card className="h-full">
                    <CardHeader>
                        <CardTitle className="font-headline">Hasil Business Plan</CardTitle>
                        <CardDescription>Gunakan hasil ini untuk kampanye investasi Anda.</CardDescription>
                    </CardHeader>
                    <CardContent className="max-h-[600px] overflow-y-auto space-y-4">
                       <Accordion type="single" collapsible defaultValue="executiveSummary" className="w-full">
                         {Object.entries(generatedPlan).map(([key, value]) => (
                            <AccordionItem value={key} key={key}>
                                <AccordionTrigger className="capitalize text-sm font-semibold">{key.replace(/([A-Z])/g, ' $1').trim()}</AccordionTrigger>
                                <AccordionContent>
                                  <div className="relative">
                                    <Button variant="ghost" size="icon" className="absolute -top-2 right-0" onClick={() => handleCopy(value as string)}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap pr-10">{value as string}</p>
                                  </div>
                                </AccordionContent>
                            </AccordionItem>
                         ))}
                       </Accordion>
                       <Button className="w-full mt-4">Gunakan untuk Kampanye Investasi</Button>
                    </CardContent>
                </Card>
            )}
            {!isLoading && !generatedPlan && (
                <div className="flex flex-col h-full items-center justify-center p-8 border-2 border-dashed rounded-lg space-y-4 text-center bg-muted/20">
                    <FileText className="w-12 h-12 text-muted-foreground" />
                    <p className="font-semibold">Business Plan Anda Akan Muncul di Sini</p>
                    <p className="text-sm text-muted-foreground">Isi formulir di sebelah kiri untuk memulai.</p>
                </div>
            )}
            </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
