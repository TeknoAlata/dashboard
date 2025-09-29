import React from "react";
import { Button } from "@/components/ui/button";
import dashboardHero from "@/assets/dashboard-hero.jpg";

interface Props {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export default function DashboardSectionHeader({ title, subtitle, showBack }: Props) {
  return (
    <div className="mb-6">
      <div className="relative min-h-[8rem] sm:h-32 md:h-36 lg:h-48 overflow-hidden rounded-lg">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${dashboardHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
        <div className="relative z-10 h-full flex items-center px-6">
          <div className="py-4">
            <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-heading font-bold gradient-text leading-tight sm:leading-snug">
              {title}
            </h1>
            {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
