import { useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Background from "@/components/Background";
import DataStream from "@/components/DataStream";
import ScrollRail from "@/components/ScrollRail";
import BootScreen from "@/components/BootScreen";
import CommandMenu from "@/components/CommandMenu";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import { profile } from "@/data";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = () => setMenuOpen(true);

  return (
    <TooltipProvider delayDuration={150}>
      <div className="dark relative min-h-screen overflow-x-hidden">
        <BootScreen />
        <DataStream />
        <Background />
        <ScrollRail />
        <Nav onOpenMenu={openMenu} />
        <CommandMenu open={menuOpen} setOpen={setMenuOpen} />
        <main className="mx-auto max-w-6xl px-4 sm:px-6">
          <Hero onOpenMenu={openMenu} />
          <Skills />
        </main>
        <footer className="border-t border-neon/10 py-8 text-center font-mono text-xs text-muted-foreground">
          <span className="text-neon">&lt;/&gt;</span> built by {profile.name} · © {new Date().getFullYear()} · v2.0
        </footer>
      </div>
    </TooltipProvider>
  );
}
