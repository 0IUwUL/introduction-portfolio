import { useEffect } from "react";
import { Mail, Cpu, ExternalLink } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { profile } from "@/data";

const sections = [
  { id: "skills", label: "Skills", icon: Cpu },
];

const linkIcon = (label: string) =>
  ({ github: Github, linkedin: Linkedin, email: Mail })[label.toLowerCase()] ?? ExternalLink;

/** Ctrl/⌘ + K command palette for jumping around the site. */
export default function CommandMenu({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen(!open); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const go = (fn: () => void) => { setOpen(false); fn(); };

  return (
    <CommandDialog open={open} onOpenChange={setOpen} className="border-neon/30 font-mono">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {sections.map((s) => (
            <CommandItem key={s.id} onSelect={() => go(() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }))}>
              <s.icon /> {s.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Connect">
          {profile.links.map((l) => {
            const Icon = linkIcon(l.label);
            return (
              <CommandItem key={l.label} onSelect={() => go(() => window.open(l.href, "_blank"))}>
                <Icon /> {l.label}
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
