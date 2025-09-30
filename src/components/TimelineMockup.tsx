import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MessageSquare, FileText, CheckCircle2, Calendar, Paperclip, Send } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

export function TimelineMockup() {
  return (
    <div className="w-full max-w-2xl">
      <Card className="overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b bg-[#f0f9f9]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3>2BR Oakland Downtown</h3>
              <p className="text-muted-foreground">
                Case #FV-2024-0847
              </p>
            </div>
            <Badge className="bg-[#00b4b4] border-none">
              Active
            </Badge>
          </div>
          
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-[#00b4b4] text-white">
                ML
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-foreground">Maria Lopez</p>
              <p className="text-muted-foreground">Applicant</p>
            </div>
            <Button size="sm" variant="outline">
              View Details
            </Button>
          </div>
        </div>

        {/* Timeline */}
        <div className="p-6 space-y-6">
          {/* Event 1 - Recent */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 rounded-full bg-[#00b4b4] flex items-center justify-center shrink-0">
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 w-px bg-border mt-2"></div>
            </div>
            <div className="flex-1 pb-6">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground">New message from Maria</p>
                <span className="text-muted-foreground">2h ago</span>
              </div>
              <div className="p-3 bg-background border rounded-lg mb-2">
                <p className="text-foreground">
                  Hi! When can I schedule the walkthrough?
                </p>
              </div>
              <Button size="sm" variant="ghost" className="text-[#00b4b4]">
                Reply
              </Button>
            </div>
          </div>

          {/* Event 2 */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 rounded-full bg-[#e8f5f5] flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5 text-[#00b4b4]" />
              </div>
              <div className="flex-1 w-px bg-border mt-2"></div>
            </div>
            <div className="flex-1 pb-6">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground">Lease pack signed</p>
                <span className="text-muted-foreground">Yesterday</span>
              </div>
              <p className="text-muted-foreground mb-2">
                Both parties completed e-signature
              </p>
              <Button size="sm" variant="outline">
                <Paperclip className="h-4 w-4 mr-2" />
                View Documents
              </Button>
            </div>
          </div>

          {/* Event 3 */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 rounded-full bg-[#e8f5f5] flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-5 w-5 text-[#00b4b4]" />
              </div>
              <div className="flex-1 w-px bg-border mt-2"></div>
            </div>
            <div className="flex-1 pb-6">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground">Identity verified</p>
                <span className="text-muted-foreground">2 days ago</span>
              </div>
              <p className="text-muted-foreground">
                Both landlord and applicant verified
              </p>
            </div>
          </div>

          {/* Event 4 */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 rounded-full bg-[#e8f5f5] flex items-center justify-center shrink-0">
                <Calendar className="h-5 w-5 text-[#00b4b4]" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground">Application started</p>
                <span className="text-muted-foreground">4 days ago</span>
              </div>
              <p className="text-muted-foreground">
                Invite sent and accepted
              </p>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t bg-background">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Send a message or template..."
              className="flex-1 px-4 py-2 border rounded-lg bg-white"
              disabled
            />
            <Button size="icon" className="bg-[#00b4b4] hover:bg-[#009999]">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}