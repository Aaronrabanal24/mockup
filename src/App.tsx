import { Header } from "./components/Header";
import { ProductMockup } from "./components/ProductMockup";
import { DiscoverMockup } from "./components/DiscoverMockup";
import { ComplyMockup } from "./components/ComplyMockup";
import { TrustBadgeMockup } from "./components/TrustBadgeMockup";
import { TimelineMockup } from "./components/TimelineMockup";
import { OffboardMockup } from "./components/OffboardMockup";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-16">
        {/* 1. Discover Product - SEO */}
        <ProductMockup
          badge="For California Landlords"
          subtitle="Search optimized profiles that attract"
          title="qualified renters."
          description="A property profile that shows up for city and neighborhood searches with built-in trust signals. Works alongside your current marketplace listings."
          features={[
            "Property profile with clean SEO and structured data",
            "Trust badges that show escrow and verification first",
            "Short link and QR for easy sharing across platforms",
            "Simple analytics for impressions and actions",
          ]}
          metrics={["147 profiles live", "2.4x higher click quality"]}
          imageSide="right"
        >
          <DiscoverMockup />
        </ProductMockup>

        {/* 2. Trust Badge Product */}
        <ProductMockup
          badge="Portable Trust Mark"
          subtitle="Add trust to every"
          title="listing."
          description="A portable badge that proves escrow and verification on any marketplace, social post, or email reply. Shows live status and routes prospects to your full profile."
          features={[
            "Badge generator with unique token per property",
            "Copy snippets for marketplace descriptions",
            "QR code for flyers and window signs",
            "Click tracking by source to compare placements",
          ]}
          metrics={["Works everywhere you list", "Live status updates"]}
          imageSide="left"
        >
          <TrustBadgeMockup />
        </ProductMockup>

        {/* 3. Timeline Product - Find Renter and Communicate */}
        <ProductMockup
          badge="One Shared Timeline"
          subtitle="Every message and action in"
          title="one place."
          description="A shared case view for landlord and renter with messages, files, and deadlines. Plain language templates keep communication clear and the record exportable."
          features={[
            "Shared timeline visible to landlord and renter",
            "Smart templates for notices, walkthroughs, and deductions",
            "Email-to-case and optional SMS relay",
            "Full audit trail with exportable PDF and JSON",
          ]}
          metrics={["Zero off-timeline communication", "One-click exports"]}
          imageSide="right"
        >
          <TimelineMockup />
        </ProductMockup>

        {/* 4. Comply Product - Secure Deposit to Start Lease */}
        <ProductMockup
          badge="Identity • Lease • Escrow"
          subtitle="Start the deposit"
          title="correct."
          description="Guided setup for identity verification, California lease pack with e-signature, and neutral escrow—all in one shared record with a renter portal."
          features={[
            "Dual identity verification for both parties",
            "California lease pack with e-signature",
            "Neutral escrow setup before move-in",
            "Move-in photo checklist and document vault",
          ]}
          metrics={["100% funded before move-in", "7 day avg. setup"]}
          imageSide="left"
        >
          <ComplyMockup />
        </ProductMockup>

        {/* 5. Offboard Product - Move Out and Return of Deposit */}
        <ProductMockup
          badge="21-Day Workflow"
          subtitle="Never miss California's 21-day"
          title="deposit deadline."
          description="Automated workflow with visible countdown, deduction helper with guardrails, and itemized letter generation. Keeps the landlord on time and well documented from walkthrough to refund."
          features={[
            "Visible countdown and smart reminders",
            "Deduction helper with math checks and proof",
            "Normal wear and tear guardrails",
            "Clean itemized letter with attachments",
          ]}
          metrics={["95% on-time return rate", "Under 10% dispute rate"]}
          imageSide="right"
        >
          <OffboardMockup />
        </ProductMockup>

        {/* Footer CTA */}
        <div className="py-24 text-center bg-gradient-to-b from-white to-[#f0f9f9]">
          <div className="container mx-auto px-6">
            <h2 className="mb-4">
              Run a professional deposit lifecycle
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join independent California landlords with one to twenty units who are shortening time to signed lease, lowering disputes, and finishing move-outs on time.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-[#00b4b4] text-white rounded-lg hover:bg-[#009999] transition-colors">
                Join the Pilot
              </button>
              <button className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors">
                Talk to a Specialist
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}