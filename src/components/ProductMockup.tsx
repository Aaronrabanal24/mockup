import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ProductMockupProps {
  badge?: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  metrics?: string[];
  imageSide?: "left" | "right";
  children?: React.ReactNode;
  primaryCTA?: string;
  secondaryCTA?: string;
}

export function ProductMockup({
  badge,
  title,
  subtitle,
  description,
  features,
  metrics,
  imageSide = "right",
  children,
  primaryCTA = "Join the Pilot",
  secondaryCTA = "Learn More",
}: ProductMockupProps) {
  const content = (
    <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-12">
      {badge && (
        <Badge
          variant="secondary"
          className="w-fit mb-6 uppercase tracking-wider bg-[#e8f5f5] text-[#00a0a0] border-none"
        >
          {badge}
        </Badge>
      )}
      <h1 className="mb-6 leading-tight">
        {subtitle}
        <br />
        <span className="text-[#00b4b4]">{title}</span>
      </h1>
      <p className="text-muted-foreground mb-8 max-w-lg">{description}</p>

      <div className="flex flex-wrap gap-3 mb-8">
        <Button className="bg-[#00b4b4] hover:bg-[#009999]">
          {primaryCTA}
        </Button>
        <Button variant="outline">{secondaryCTA}</Button>
      </div>

      {features && features.length > 0 && (
        <div className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#00b4b4] mt-0.5 shrink-0" />
              <p className="text-foreground">{feature}</p>
            </div>
          ))}
        </div>
      )}

      {metrics && metrics.length > 0 && (
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="h-2 w-2 bg-[#00b4b4] rounded-full"></span>
          <p>{metrics.join(" • ")}</p>
        </div>
      )}
    </div>
  );

  const mockup = (
    <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-[#f0f9f9] to-white">
      {children}
    </div>
  );

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row">
      {imageSide === "left" ? (
        <>
          {mockup}
          {content}
        </>
      ) : (
        <>
          {content}
          {mockup}
        </>
      )}
    </div>
  );
}