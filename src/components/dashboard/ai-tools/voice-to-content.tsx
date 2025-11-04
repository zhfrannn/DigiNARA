"use client";

import { useState } from "react";
import { Mic, Square, Copy, Download, Loader2, Sparkles } from "lucide-react";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useRecorder } from "@/hooks/use-recorder";
import { generateProductDescriptions } from "@/ai/flows/generate-product-descriptions";
import type { GenerateProductDescriptionsOutput } from "@/ai/flows/generate-product-descriptions";

function GeneratedContentCard({ title, content, onCopy }: { title: string; content: string; onCopy: (content: string) => void }) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold">{title}</h4>
            <Button variant="ghost" size="sm" onClick={() => onCopy(content)}>
              <Copy className="mr-2 h-4 w-4" />
              Salin
            </Button>
          </div>
          <div className="text-sm text-muted-foreground whitespace-pre-wrap p-4 bg-muted/50 rounded-md max-h-[400px] overflow-y-auto">
            {content}
          </div>
        </CardContent>
      </Card>
    )
}

export function VoiceToContent() {
  const { toast } = useToast();
  const { status, audioData, startRecording, stopRecording, reset } = useRecorder();
  const [isLoading, setIsLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<GenerateProductDescriptionsOutput | null>(null);

  const handleGenerate = async () => {
    if (!audioData) {
      toast({
        title: "Error",
        description: "Tidak ada rekaman suara.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setGeneratedContent(null);
    try {
      const result = await generateProductDescriptions({ voiceRecordingDataUri: audioData });
      setGeneratedContent(result);
      toast({
        title: "Sukses!",
        description: "Konten berhasil dibuat.",
      });
    } catch (error) {
      console.error("Error generating content:", error);
      toast({
        title: "Gagal Membuat Konten",
        description: "Gagal membuat konten dari suara. Silakan coba lagi.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast({
      title: "Tersalin!",
      description: "Konten disalin ke clipboard.",
    });
  };

  const handleReset = () => {
    reset();
    setGeneratedContent(null);
  }

  return (
    <AccordionItem value="voice-to-content" className="bg-card border rounded-lg">
      <AccordionTrigger className="hover:no-underline p-4 text-left">
        <div className="flex items-start md:items-center gap-4">
            <div className="p-3 bg-secondary/10 rounded-lg mt-1 md:mt-0">
                <Mic className="w-6 h-6 text-secondary" />
            </div>
            <div>
                <p className="font-headline text-lg font-semibold">Voice-to-Content Generator</p>
                <p className="text-sm text-muted-foreground font-normal">Ceritakan produk Anda, AI akan buatkan semua kontennya.</p>
            </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="p-4 pt-0">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left side: Recorder */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">1. Rekam Deskripsi Produk Anda</h3>
                <p className="text-sm text-muted-foreground">Tekan tombol rekam dan ceritakan tentang produk Anda. Jelaskan bahan, proses pembuatan, keunikan, dan cerita di baliknya.</p>
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg space-y-4">
                  {status === 'recording' ? (
                    <Button onClick={stopRecording} size="lg" variant="destructive" className="w-24 h-24 rounded-full">
                      <Square className="w-10 h-10" />
                      <span className="sr-only">Stop</span>
                    </Button>
                  ) : (
                    <Button onClick={startRecording} size="lg" className="w-24 h-24 rounded-full" disabled={status !== 'idle'}>
                      <Mic className="w-10 h-10" />
                      <span className="sr-only">Record</span>
                    </Button>
                  )}
                  <p className="text-sm font-medium capitalize">{status === 'idle' ? 'Siap Merekam' : status === 'recording' ? 'Merekam...' : 'Selesai'}</p>
                </div>
                {audioData && status === 'stopped' && (
                  <div className="space-y-2">
                    <h4 className="font-semibold">Pratinjau Suara:</h4>
                    <audio controls src={audioData} className="w-full"></audio>
                    <div className="flex gap-2">
                        <Button onClick={handleReset} variant="outline">Rekam Ulang</Button>
                    </div>
                  </div>
                )}
                 {status === 'error' && (
                    <p className="text-destructive text-center">Tidak dapat mengakses mikrofon. Mohon izinkan akses mikrofon di browser Anda.</p>
                 )}
              </div>

              {/* Right side: Generation */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">2. Generate Konten dengan AI</h3>
                <p className="text-sm text-muted-foreground">Setelah selesai, tekan tombol "Generate" dan biarkan AI mengubah suara Anda menjadi berbagai format konten marketing.</p>
                <Button onClick={handleGenerate} disabled={!audioData || isLoading || status !== 'stopped'} className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate Konten
                </Button>
                
                {isLoading && (
                  <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg space-y-4 text-center h-full">
                    <Loader2 className="w-12 h-12 animate-spin text-secondary" />
                    <p className="font-semibold">AI sedang membuat konten...</p>
                    <p className="text-sm text-muted-foreground">Proses ini mungkin memakan waktu beberapa saat.</p>
                  </div>
                )}
                
                {generatedContent && (
                  <div className="pt-4">
                     <h3 className="font-semibold text-lg mb-4">3. Hasil Konten Anda</h3>
                    <Tabs defaultValue="description" className="w-full">
                      <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5 mb-4 h-auto flex-wrap lg:h-10">
                        <TabsTrigger value="description">Deskripsi</TabsTrigger>
                        <TabsTrigger value="instagram">Instagram</TabsTrigger>
                        <TabsTrigger value="article">Artikel</TabsTrigger>
                        <TabsTrigger value="video">Video Script</TabsTrigger>
                        <TabsTrigger value="faq">FAQ</TabsTrigger>
                      </TabsList>
                      <TabsContent value="description">
                        <GeneratedContentCard title="Deskripsi Produk" content={generatedContent.productDescription} onCopy={handleCopy} />
                      </TabsContent>
                      <TabsContent value="instagram">
                        <GeneratedContentCard title="Caption Instagram" content={generatedContent.instagramCaption} onCopy={handleCopy} />
                      </TabsContent>
                      <TabsContent value="article">
                        <GeneratedContentCard title="Artikel Storytelling" content={generatedContent.storytellingArticle} onCopy={handleCopy} />
                      </TabsContent>
                      <TabsContent value="video">
                        <GeneratedContentCard title="Script Video" content={generatedContent.videoScript} onCopy={handleCopy} />
                      </TabsContent>
                      <TabsContent value="faq">
                        <GeneratedContentCard title="Frequently Asked Questions (FAQ)" content={generatedContent.faq} onCopy={handleCopy} />
                      </TabsContent>
                    </Tabs>
                    <div className="mt-4 flex gap-2">
                        <Button variant="outline"><Download className="mr-2"/> Download Semua</Button>
                        <Button>Gunakan di Produk</Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
      </AccordionContent>
    </AccordionItem>
  );
}
