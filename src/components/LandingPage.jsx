import React from "react";
import { FileText, Sparkles, Download, ArrowDown } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import FinancialForm from "./FinancialForm";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50/90">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-primary/10 bg-gradient-to-br from-slate-50 via-primary/5 to-emerald-50/30 px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="icon-float mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-emerald-500 text-white shadow-lg icon-glow">
            <FileText className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Rapports financiers
            <span className="gradient-text block">générés par l'IA</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600 sm:text-xl">
            Saisissez vos données, recevez un rapport PDF structuré avec résumé exécutif,
            analyse de performance et perspectives — propulsé par Gemini.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="h-12 rounded-xl bg-gradient-to-r from-primary to-emerald-500 px-6 shadow-lg transition-smooth hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/25"
              onClick={() => scrollTo("generer")}
            >
              <FileText className="mr-2 h-5 w-5" />
              Générer un rapport
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-xl border-primary/30 text-slate-700 transition-smooth hover:bg-primary/10 hover:border-primary/50"
              onClick={() => scrollTo("comment-ca-marche")}
            >
              Comment ça marche
            </Button>
          </div>
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => scrollTo("comment-ca-marche")}
              className="flex flex-col items-center gap-1 text-slate-400 transition-smooth hover:text-primary"
              aria-label="Défiler vers le bas"
            >
              <ArrowDown className="h-6 w-6 icon-float" />
              <span className="text-xs font-medium">Découvrir</span>
            </button>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment-ca-marche" className="scroll-mt-20 border-b border-primary/10 bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Comment ça marche
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Trois étapes pour obtenir un rapport financier professionnel au format PDF.
          </p>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            <Card className="group overflow-hidden rounded-2xl border-primary/10 bg-white transition-smooth hover:shadow-xl hover:shadow-primary/10 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="icon-float mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-emerald-500/20 text-primary transition-smooth group-hover:icon-glow">
                  <FileText className="h-7 w-7" />
                </div>
                <CardTitle className="text-lg text-slate-900">1. Saisir les données</CardTitle>
                <CardDescription className="text-slate-600">
                  Renseignez l'identité de l'entreprise, la période, les indicateurs financiers
                  et les événements clés.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="group overflow-hidden rounded-2xl border-primary/10 bg-white transition-smooth hover:shadow-xl hover:shadow-primary/10 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="icon-float mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-emerald-500/20 text-primary transition-smooth group-hover:icon-glow">
                  <Sparkles className="h-7 w-7" />
                </div>
                <CardTitle className="text-lg text-slate-900">2. Analyse par l'IA</CardTitle>
                <CardDescription className="text-slate-600">
                  Gemini génère résumé exécutif, analyse de la performance, situation financière,
                  perspectives et conclusion.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="group overflow-hidden rounded-2xl border-primary/10 bg-white transition-smooth hover:shadow-xl hover:shadow-primary/10 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="icon-float mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-emerald-500/20 text-primary transition-smooth group-hover:icon-glow">
                  <Download className="h-7 w-7" />
                </div>
                <CardTitle className="text-lg text-slate-900">3. Télécharger le PDF</CardTitle>
                <CardDescription className="text-slate-600">
                  Le rapport est mis en forme en PDF (2 pages) puis téléchargé automatiquement.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section id="generer" className="scroll-mt-20 bg-gradient-to-b from-slate-50/80 to-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Générer votre rapport
            </h2>
            <p className="mt-2 text-slate-600">
              Renseignez les champs ci-dessous puis cliquez sur « Générer et télécharger le PDF ».
            </p>
          </div>
          <FinancialForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-primary/10 bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-5xl text-center text-sm text-slate-500">
          <p>Rapports Financiers IA — Génération de rapports PDF par Gemini</p>
        </div>
      </footer>
    </div>
  );
}
