import React, { useState } from "react";
import { Download, Loader2, AlertCircle, CheckCircle2, Building2, TrendingUp, FileEdit, ChevronDown } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ReportPDF from "./ReportPDF";

const API_BASE = import.meta.env.VITE_API_URL || "";

const initialFormData = {
  entreprise: "",
  secteur: "",
  periode: "",
  devise: "",
  chiffre_affaires: "",
  charges: "",
  resultat_net: "",
  tresorerie: "",
  dettes: "",
  evenements_cles: "",
};

const inputClass =
  "transition-input rounded-xl border-2 border-slate-200/80 bg-white py-2.5 placeholder:text-slate-400 hover:border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-0";

const DEVISES = [
  "FCFA", "XOF", "XAF", "EUR", "USD", "GBP", "CHF", "CAD", "JPY", "CNY",
  "MAD", "TND", "DZD", "XAU", "BTC",
];

export default function FinancialForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsed = e.target.type === "number" ? (value === "" ? "" : Number(value)) : value;
    setFormData((prev) => ({ ...prev, [name]: parsed }));
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (!formData.entreprise?.trim()) {
      setError("Le nom de l'entreprise est requis.");
      setLoading(false);
      return;
    }
    if (!formData.periode?.trim()) {
      setError("La période est requise.");
      setLoading(false);
      return;
    }

    const payload = {
      ...formData,
      chiffre_affaires: Number(formData.chiffre_affaires) || 0,
      charges: Number(formData.charges) || 0,
      resultat_net: Number(formData.resultat_net) || 0,
      tresorerie: Number(formData.tresorerie) || 0,
      dettes: Number(formData.dettes) || 0,
    };

    try {
      const url = `${API_BASE}/api/generate-report`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.message || json.error || "Erreur lors de la génération");
      }

      if (!json.success || !json.data) {
        throw new Error("Réponse API invalide");
      }

      const reportData = json.data;
      const blob = await pdf(<ReportPDF report={reportData} />).toBlob();
      const urlBlob = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = urlBlob;
      a.download = `Rapport_${formData.entreprise || "rapport"}_${formData.periode || "periode"}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(urlBlob);
      setSuccess(true);
    } catch (err) {
      console.error("Erreur:", err);
      setError(err.message || "Impossible de générer le rapport. Vérifiez que l'API est lancée (dossier api/).");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="overflow-hidden rounded-2xl border-2 border-primary/10 bg-white shadow-xl shadow-primary/5 transition-smooth hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/20">
      <CardHeader className="space-y-1 border-b border-primary/10 bg-gradient-to-br from-primary/5 via-white to-emerald-500/5 px-6 py-7 sm:px-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-emerald-500/20 text-primary">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-xl font-semibold text-slate-900">
              Données du rapport
            </CardTitle>
            <CardDescription className="mt-1 text-slate-600">
              <span className="font-medium text-primary">Entreprise</span> et{" "}
              <span className="font-medium text-primary">Période</span> sont obligatoires.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div
              role="alert"
              className="flex items-center gap-3 rounded-xl border-2 border-red-200/80 bg-red-50/90 px-4 py-3.5 text-sm text-red-800 animate-fade-in"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div
              role="status"
              className="flex items-center gap-3 rounded-xl border-2 border-emerald-200/80 bg-emerald-50/90 px-4 py-3.5 text-sm text-emerald-800 animate-fade-in"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
              <span>Rapport généré et téléchargé avec succès.</span>
            </div>
          )}

          {/* Identité */}
          <section className="focus-glow rounded-2xl bg-gradient-to-br from-slate-50/80 to-primary/5 p-5 transition-smooth sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-0.5 w-8 rounded-full bg-gradient-to-r from-primary to-emerald-500" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-600">
                Identité de l'entreprise
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="entreprise" className="text-slate-700 font-medium">
                  Entreprise <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="entreprise"
                  name="entreprise"
                  value={formData.entreprise}
                  onChange={handleChange}
                  placeholder="Ex. Mon Entreprise SARL"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="secteur" className="text-slate-700 font-medium">Secteur</Label>
                <Input
                  id="secteur"
                  name="secteur"
                  value={formData.secteur}
                  onChange={handleChange}
                  placeholder="Ex. Services numériques"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="periode" className="text-slate-700 font-medium">
                  Période <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="periode"
                  name="periode"
                  value={formData.periode}
                  onChange={handleChange}
                  placeholder="Ex. 2025"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="devise" className="text-slate-700 font-medium">Devise</Label>
                <div className="relative">
                  <Input
                    id="devise"
                    name="devise"
                    list="devise-list"
                    value={formData.devise}
                    onChange={handleChange}
                    placeholder="Choisir ou saisir (ex. FCFA, EUR)"
                    className={`pr-10 ${inputClass}`}
                    autoComplete="off"
                  />
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden />
                  <datalist id="devise-list">
                    {DEVISES.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                </div>
              </div>
            </div>
          </section>

          {/* Indicateurs financiers */}
          <section className="focus-glow rounded-2xl bg-gradient-to-br from-slate-50/80 to-primary/5 p-5 transition-smooth sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-600">
                Indicateurs financiers
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { id: "chiffre_affaires", label: "Chiffre d'affaires" },
                { id: "charges", label: "Charges" },
                { id: "resultat_net", label: "Résultat net" },
                { id: "tresorerie", label: "Trésorerie" },
                { id: "dettes", label: "Dettes", full: true },
              ].map(({ id, label, full }) => (
                <div key={id} className={`space-y-2 ${full ? "sm:col-span-2" : ""}`}>
                  <Label htmlFor={id} className="text-slate-700 font-medium">{label}</Label>
                  <Input
                    id={id}
                    name={id}
                    type="number"
                    min="0"
                    step="1"
                    value={formData[id] === "" ? "" : formData[id]}
                    onChange={handleChange}
                    placeholder="0"
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Événements clés */}
          <section className="focus-glow rounded-2xl bg-gradient-to-br from-slate-50/80 to-primary/5 p-5 transition-smooth sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <FileEdit className="h-4 w-4 text-primary" />
              <Label htmlFor="evenements_cles" className="text-sm font-semibold uppercase tracking-wider text-slate-600">
                Événements clés
              </Label>
            </div>
            <Textarea
              id="evenements_cles"
              name="evenements_cles"
              rows={4}
              value={formData.evenements_cles}
              onChange={handleChange}
              placeholder="Décrivez les événements marquants de la période (expansion, contrats, investissements…)"
              className={`resize-none ${inputClass}`}
            />
          </section>

          {/* CTA */}
          <div className="flex flex-col-reverse gap-4 rounded-2xl border-2 border-dashed border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
            <p className="text-sm text-slate-600">
              Le rapport est généré par Gemini puis mis en forme en PDF.
            </p>
            <Button
              type="submit"
              disabled={loading}
              className="h-12 min-w-[220px] rounded-xl bg-gradient-to-r from-primary to-emerald-500 font-semibold shadow-lg transition-smooth hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/25 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-70"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Génération en cours…
                </>
              ) : (
                <>
                  <Download className="h-5 w-5" />
                  Générer et télécharger le PDF
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
