import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ComingSoonCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ComingSoonCard({ title, description, icon: Icon }: ComingSoonCardProps) {
  return (
    <Card className="flex flex-col h-full opacity-70 hover:opacity-100 transition-opacity">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Icon className="w-8 h-8 text-muted-foreground" />
          <Badge variant="outline">Segera Hadir</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardTitle className="text-lg font-semibold font-headline">{title}</CardTitle>
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
