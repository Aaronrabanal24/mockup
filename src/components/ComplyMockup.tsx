import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle2, FileText, Shield, Upload, Camera } from "lucide-react";

export function ComplyMockup() {
  return (
    <div className="w-full max-w-2xl space-y-4">
      <Card className="p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h3>Setup Progress</h3>
          <Badge className="bg-[#e8f5f5] text-[#00a0a0] border-none">
            Step 3 of 5
          </Badge>
        </div>

        <div className="space-y-4">
          {/* Step 1 - Complete */}
          <div className="flex items-start gap-4 p-4 bg-background rounded-lg border">
            <div className="h-10 w-10 rounded-full bg-[#e8f5f5] flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-5 w-5 text-[#00b4b4]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground">Identity Verification</p>
                <Badge
                  variant="secondary"
                  className="bg-green-50 text-green-700 border-none"
                >
                  Complete
                </Badge>
              </div>
              <p className="text-muted-foreground">
                Both parties verified
              </p>
            </div>
          </div>

          {/* Step 2 - Complete */}
          <div className="flex items-start gap-4 p-4 bg-background rounded-lg border">
            <div className="h-10 w-10 rounded-full bg-[#e8f5f5] flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-5 w-5 text-[#00b4b4]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground">Lease Pack</p>
                <Badge
                  variant="secondary"
                  className="bg-green-50 text-green-700 border-none"
                >
                  Complete
                </Badge>
              </div>
              <p className="text-muted-foreground">
                E-signed by both parties
              </p>
            </div>
          </div>

          {/* Step 3 - Active */}
          <div className="flex items-start gap-4 p-4 bg-[#f0f9f9] rounded-lg border-2 border-[#00b4b4]">
            <div className="h-10 w-10 rounded-full bg-[#00b4b4] flex items-center justify-center shrink-0">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground">Escrow Setup</p>
                <Badge className="bg-[#00b4b4] border-none">
                  In Progress
                </Badge>
              </div>
              <p className="text-muted-foreground mb-3">
                $2,800 deposit • Awaiting transfer
              </p>
              <div className="flex gap-2">
                <div className="px-3 py-1.5 bg-white rounded border text-muted-foreground">
                  Link sent to renter
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 - Upcoming */}
          <div className="flex items-start gap-4 p-4 bg-background rounded-lg border border-dashed">
            <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
              <Camera className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-foreground mb-1">
                Move-in Photos
              </p>
              <p className="text-muted-foreground">
                Available after escrow funded
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <div className="text-[#00b4b4] mb-1">7 days</div>
          <p className="text-muted-foreground">Avg. setup time</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-[#00b4b4] mb-1">100%</div>
          <p className="text-muted-foreground">Funded before move-in</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-[#00b4b4] mb-1">2-way</div>
          <p className="text-muted-foreground">Identity checks</p>
        </Card>
      </div>
    </div>
  );
}