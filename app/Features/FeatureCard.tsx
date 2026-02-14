'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  item: {
    icon: React.ComponentType<{ className?: string }>;
    titre: string;
    description: string;
    badge: string | null;
    details: string;
    screenshot?: string | null;
  };
}

export default function FeatureCard({ item }: FeatureCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = item.icon;

  return (
    <Card className="card hover:shadow-lg transition-all duration-300 hover:border-primary group">
      <CardHeader>
        <div className="flex items-start justify-between mb-3">
          <div className="h-10 w-10 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          {item.badge && (
            <Badge variant="secondary" className="text-xs">
              {item.badge}
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">{item.titre}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm text-text-secondary">{item.description}</p>

        {/* Collapsible Details */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium group/btn"
        >
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform duration-300",
              isOpen && "rotate-180"
            )}
          />
          En savoir plus
        </button>

        {isOpen && (
          <div className="pt-2 border-t border-primary/10 text-sm text-text-secondary">
            {item.details}
          </div>
        )}
      </CardContent>
    </Card>
  );
}