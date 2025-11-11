import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp, LucideIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface SectionCardProps {
  title: string;
  icon?: LucideIcon;
  children: React.ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
}

export function SectionCard({
  title,
  icon: Icon,
  children,
  defaultOpen = true,
  collapsible = true,
}: SectionCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Card>
      <CardHeader className="space-y-0 pb-4">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
            {Icon && <Icon className="h-6 w-6 text-primary flex-shrink-0" />}
            <span>{title}</span>
          </CardTitle>
          {collapsible && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              data-testid={`button-toggle-${title.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex-shrink-0"
            >
              {isOpen ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </Button>
          )}
        </div>
      </CardHeader>
      {isOpen && <CardContent className="pt-0">{children}</CardContent>}
    </Card>
  );
}
