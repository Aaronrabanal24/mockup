import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Star, Shield, QrCode, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function DiscoverMockup() {
  return (
    <div className="w-full max-w-2xl">
      <Card className="overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="relative h-48 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1597715186877-69a03e8945c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxpZm9ybmlhJTIwYXBhcnRtZW50JTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU5MjEyMDE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Property"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <Badge className="bg-[#00b4b4] border-none">
              <Shield className="h-3 w-3 mr-1" />
              Verified & Escrowed
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3>Modern 2BR Apartment in Downtown Oakland</h3>
            <div className="flex items-center gap-2 text-muted-foreground mt-2">
              <MapPin className="h-4 w-4" />
              <span>Oakland, CA 94612 • Downtown</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-[#00b4b4]">$2,800/mo</div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-[#00b4b4] text-[#00b4b4]" />
              <span>Featured</span>
            </div>
          </div>

          <div className="pt-4 border-t space-y-3">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-[#00b4b4] shrink-0 mt-0.5" />
              <div>
                <p className="text-foreground">Deposit Protection</p>
                <p className="text-muted-foreground">
                  Security deposit held in neutral escrow
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <QrCode className="h-5 w-5 text-[#00b4b4] shrink-0 mt-0.5" />
              <div>
                <p className="text-foreground">Easy Sharing</p>
                <p className="text-muted-foreground">
                  Short link and QR code included
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BarChart3 className="h-5 w-5 text-[#00b4b4] shrink-0 mt-0.5" />
              <div>
                <p className="text-foreground">SEO Optimized</p>
                <p className="text-muted-foreground">
                  Rich snippets and local search ready
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <Button className="w-full bg-[#00b4b4] hover:bg-[#009999]">
              Ask a Question
            </Button>
            <Button variant="outline" className="w-full">
              Start Application
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}