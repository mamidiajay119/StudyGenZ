import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface SummaryCardProps {
  title: string;
  icon: LucideIcon;
  content: string;
  colorClass?: string;
}

export function SummaryCard({ title, icon: Icon, content, colorClass = "text-primary" }: SummaryCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Icon className={`h-5 w-5 flex-shrink-0 ${colorClass}`} />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{content}</p>
      </CardContent>
    </Card>
  );
}
