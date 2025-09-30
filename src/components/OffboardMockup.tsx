import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, AlertCircle, Receipt, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function OffboardMockup() {
  return (
    <div className="w-full max-w-2xl space-y-4">
      <Card className="p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Badge className="bg-[#00b4b4] border-none mb-2">STEP 4</Badge>
            <h3>Deposit release</h3>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowRight className="h-4 w-4 rotate-180" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Timeline Alert */}
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg mb-6">
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-amber-900 mb-1">
                Returned within 21 days
              </p>
              <p className="text-amber-700">
                Auto alerts sent on day 16, 19, and 20 to keep the clock on
                track.
              </p>
            </div>
          </div>
        </div>

        {/* Deductions */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between pb-3 border-b">
            <p className="text-muted-foreground uppercase tracking-wide">
              Itemized Deductions
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-foreground mb-1">Cleaning</p>
                <p className="text-muted-foreground">
                  Receipt attached
                </p>
              </div>
              <p className="text-foreground">$150</p>
            </div>

            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-foreground mb-1">Repairs</p>
                <p className="text-muted-foreground">
                  Estimate attached
                </p>
              </div>
              <p className="text-foreground">$200</p>
            </div>

            <div className="pt-3 border-t flex justify-between items-center">
              <p className="text-foreground">Total deductions</p>
              <p className="text-foreground">$350</p>
            </div>
          </div>
        </div>

        {/* Escrow Status */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-[#e8f5f5] rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-4 w-4 text-[#00b4b4]" />
              <p className="uppercase tracking-wide text-[#00a0a0]">
                Escrow Status
              </p>
            </div>
            <p className="text-[#00a0a0]">Release confirmed</p>
            <p className="text-[#00a0a0]">✓ Funds sent to renter</p>
          </div>

          <div className="p-4 bg-white rounded-lg border">
            <p className="uppercase tracking-wide text-muted-foreground mb-2">
              Refund Amount
            </p>
            <p className="text-foreground">$2,100 released</p>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <div className="text-[#00b4b4] mb-1">95%</div>
          <p className="text-muted-foreground">On-time rate</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-[#00b4b4] mb-1">{"<10%"}</div>
          <p className="text-muted-foreground">Dispute rate</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-[#00b4b4] mb-1">40 min</div>
          <p className="text-muted-foreground">Avg. time</p>
        </Card>
      </div>
    </div>
  );
}