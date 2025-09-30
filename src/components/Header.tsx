import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-[#00b4b4] flex items-center justify-center">
            <span className="text-white">F</span>
          </div>
          <span className="text-foreground">Fairvia</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-foreground hover:text-[#00b4b4] transition-colors">
            How It Works
          </a>
          <a href="#" className="text-foreground hover:text-[#00b4b4] transition-colors">
            Features
          </a>
          <a href="#" className="text-foreground hover:text-[#00b4b4] transition-colors">
            Pricing
          </a>
          <a href="#" className="text-foreground hover:text-[#00b4b4] transition-colors">
            Get Started
          </a>
        </nav>

        <Button className="bg-[#00b4b4] hover:bg-[#009999]">
          Join the Pilot
        </Button>
      </div>
    </header>
  );
}