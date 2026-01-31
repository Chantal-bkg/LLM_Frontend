import React from "react";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <div className="icon-float flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-500 text-primary-foreground shadow-md transition-smooth group-hover:icon-glow">
            <FileText className="h-5 w-5" />
          </div>
          <span className="hidden font-semibold text-slate-800 sm:inline-block">
            Rapports Financiers IA
          </span>
        </a>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-slate-600 transition-smooth hover:bg-primary/10 hover:text-primary"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Accueil
          </Button>
          <Button
            variant="default"
            size="sm"
            className="rounded-xl bg-gradient-to-r from-primary to-emerald-500 shadow-md transition-smooth hover:shadow-lg hover:shadow-primary/25"
            onClick={() => scrollTo("generer")}
          >
            Générer un rapport
          </Button>
        </nav>
      </div>
    </header>
  );
}
