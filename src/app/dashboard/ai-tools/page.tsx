import { BrainCircuit, Camera, Layers } from "lucide-react";
import { VoiceToContent } from "@/components/dashboard/ai-tools/voice-to-content";
import { BusinessPlanGenerator } from "@/components/dashboard/ai-tools/business-plan-generator";
import { ComingSoonCard } from "@/components/dashboard/ai-tools/coming-soon-card";
import { Accordion } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

export default function AiToolsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Asisten DigiNARA AI</h1>
        <p className="text-muted-foreground mt-2">
          Manfaatkan kekuatan AI untuk membuat konten, merencanakan bisnis, dan mengembangkan usaha kerajinan Anda.
        </p>
      </div>
      
      <Accordion type="single" collapsible className="w-full space-y-6">
          <VoiceToContent />
          <BusinessPlanGenerator />
      </Accordion>

      <Separator />

      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Akan Segera Hadir</h2>
        <p className="text-muted-foreground mt-1">
          Kami terus mengembangkan tools baru untuk membantu Anda.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ComingSoonCard
          title="Smart Photography Assistant"
          description="Ambil foto produk profesional dengan panduan AI real-time."
          icon={Camera}
        />
        <ComingSoonCard
          title="Multi-Format Content Generator"
          description="Ubah satu wawancara menjadi 7+ format konten siap jual."
          icon={Layers}
        />
        <ComingSoonCard
          title="Content Usage Tracker"
          description="Lacak performa konten yang dihasilkan AI untuk optimasi."
          icon={BrainCircuit}
        />
      </div>
    </div>
  );
}
