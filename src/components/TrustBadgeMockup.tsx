import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Shield, ExternalLink, Copy, QrCode as QrCodeIcon } from "lucide-react";
import { Button } from "./ui/button";

export function TrustBadgeMockup() {
  return (
    <div className="w-full max-w-2xl space-y-6">
      {/* Badge Preview */}
      <Card className="p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-full bg-[#00b4b4] flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h4>Your Trust Badge</h4>
            <p className="text-muted-foreground">
              Ready to use everywhere
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Live Badge */}
          <div className="p-4 bg-[#f0f9f9] rounded-lg border-2 border-[#00b4b4]">
            <div className="flex items-start gap-3 mb-3">
              <Shield className="h-5 w-5 text-[#00b4b4] shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-foreground">Fairvia Protected</p>
                  <Badge className="bg-green-50 text-green-700 border-none">
                    Live
                  </Badge>
                </div>
                <p className="text-muted-foreground">
                  Deposit in neutral escrow • Identity verified
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="w-full bg-white hover:bg-gray-50"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View Property Details
            </Button>
          </div>

          {/* Copy Snippet */}
          <div>
            <label className="block mb-2">Copy for listings</label>
            <div className="p-3 bg-muted rounded-lg border font-mono">
              <p className="break-all">
                ✓ Fairvia Protected - Deposit in escrow, identity verified
                fairvia.com/p/abc123
              </p>
            </div>
            <Button size="sm" variant="ghost" className="mt-2 w-full">
              <Copy className="h-4 w-4 mr-2" />
              Copy Text
            </Button>
          </div>

          {/* QR Code */}
          <div className="flex items-center gap-4 p-4 bg-background rounded-lg border">
            <div className="h-20 w-20 bg-white border-2 border-[#00b4b4] rounded-lg flex items-center justify-center shrink-0">
              <QrCodeIcon className="h-12 w-12 text-[#00b4b4]" />
            </div>
            <div className="flex-1">
              <p className="text-foreground mb-1">QR Code</p>
              <p className="text-muted-foreground">
                For flyers and window signs
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="text-[#00b4b4] mb-1">2.4x</div>
          <p className="text-muted-foreground">
            Higher click quality
          </p>
        </Card>
        <Card className="p-4">
          <div className="text-[#00b4b4] mb-1">5 sources</div>
          <p className="text-muted-foreground">
            Track all placements
          </p>
        </Card>
      </div>
    </div>
  );
}