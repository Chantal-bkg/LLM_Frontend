import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

function formatNumber(num, devise = "") {
  if (num == null || isNaN(num)) return "—";
  const n = Number(num);
  if (n >= 1e9) return `${(n / 1e9).toFixed(2).replace(".", ",")} Md ${devise}`.trim();
  if (n >= 1e6) return `${(n / 1e6).toFixed(2).replace(".", ",")} M ${devise}`.trim();
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)} k ${devise}`.trim();
  return `${n.toLocaleString("fr-FR")} ${devise}`.trim();
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 10,
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: "#1e3a5f",
    paddingBottom: 12,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1e3a5f",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 11,
    color: "#64748b",
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1e3a5f",
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  paragraph: {
    lineHeight: 1.5,
    color: "#334155",
    marginBottom: 6,
    textAlign: "justify",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
    gap: 8,
  },
  metric: {
    width: "48%",
    padding: 10,
    backgroundColor: "#f8fafc",
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: "#3b82f6",
  },
  metricLabel: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 2,
  },
  metricValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#1e3a5f",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    fontSize: 8,
    color: "#94a3b8",
    textAlign: "center",
  },
});

const MESSAGE_ERREUR_IA = "Le rapport n'a pas pu être généré par l'IA. Vérifiez la clé API Gemini dans le fichier .env du serveur (api/).";
const MESSAGE_ANALYSE_ERREUR = "Les indicateurs ci-dessous reprennent les données saisies. Pour obtenir une analyse rédigée par Gemini, configurez une clé API valide sur https://aistudio.google.com/apikey";

function getText(report, ...keys) {
  if (!report) return "—";
  for (const k of keys) {
    const v = report[k];
    if (v !== undefined && v !== null && String(v).trim() !== "") return String(v);
  }
  return "—";
}

export default function ReportPDF({ report }) {
  const meta = report?.metadata || {};
  const devise = meta.devise || "";
  const perf = report?.performance || {};
  const perfNum = typeof perf === "object" && perf !== null ? perf : {};

  // Toujours privilégier le contenu réel : n'afficher les messages d'erreur que s'il n'y a aucun texte
  const resumeRaw = getText(report, "resumeExecutif", "resume_executif", "résuméExécutif");
  const analyseRaw = getText(perfNum, "analyse", "Analyse") || getText(report?.performance, "analyse");
  const situationRaw = getText(report, "situationFinanciere", "situation_financiere", "situationFinancière");
  const perspectivesRaw = getText(report, "perspectives", "Perspectives");
  const conclusionRaw = getText(report, "conclusion", "Conclusion");

  const hasAnyContent = [resumeRaw, analyseRaw, situationRaw, perspectivesRaw, conclusionRaw].some((t) => t !== "—" && String(t).trim().length > 10);
  const showErrorFallback = meta.error === true && !hasAnyContent;

  const resumeText = resumeRaw !== "—" ? resumeRaw : showErrorFallback ? MESSAGE_ERREUR_IA : "—";
  const analyseText = analyseRaw !== "—" ? analyseRaw : showErrorFallback ? MESSAGE_ANALYSE_ERREUR : "—";
  const situationText = situationRaw !== "—" ? situationRaw : "—";
  const perspectivesText = perspectivesRaw !== "—" ? perspectivesRaw : "—";
  const conclusionText = conclusionRaw !== "—" ? conclusionRaw : showErrorFallback ? "Veuillez configurer une clé API Gemini valide puis régénérer le rapport." : "—";

  const footerNote = `Document généré par l'API Gemini · ${meta.entreprise || "—"} — Rapport ${meta.periode || "—"} — Confidentiel`;

  return (
    <Document>
      {/* Page 1 : En-tête, Résumé exécutif, Performance financière (analyse + indicateurs) */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Rapport financier</Text>
          <Text style={styles.subtitle}>
            {meta.entreprise || "—"} · {meta.secteur || "—"} · Période {meta.periode || "—"}
          </Text>
          <Text style={[styles.subtitle, { marginTop: 4 }]}>
            Généré le {meta.generatedAt ? new Date(meta.generatedAt).toLocaleDateString("fr-FR", { dateStyle: "long" }) : "—"}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Résumé exécutif</Text>
          <Text style={styles.paragraph}>{resumeText}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Performance financière</Text>
          <Text style={styles.paragraph}>{analyseText}</Text>
          <View style={styles.grid}>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Chiffre d'affaires</Text>
              <Text style={styles.metricValue}>{formatNumber(perfNum.chiffreAffaires, devise)}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Résultat net</Text>
              <Text style={styles.metricValue}>{formatNumber(perfNum.resultatNet, devise)}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Marge nette</Text>
              <Text style={styles.metricValue}>{perfNum.marge != null ? `${perfNum.marge} %` : "—"}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Charges</Text>
              <Text style={styles.metricValue}>{formatNumber(perfNum.charges, devise)}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Trésorerie</Text>
              <Text style={styles.metricValue}>{formatNumber(perfNum.tresorerie, devise)}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Dettes</Text>
              <Text style={styles.metricValue}>{formatNumber(perfNum.dettes, devise)}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>{footerNote}</Text>
      </Page>

      {/* Page 2 : Situation financière, Perspectives, Conclusion */}
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Situation financière</Text>
          <Text style={styles.paragraph}>{situationText}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Perspectives</Text>
          <Text style={styles.paragraph}>{perspectivesText}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. Conclusion</Text>
          <Text style={styles.paragraph}>{conclusionText}</Text>
        </View>

        <Text style={styles.footer}>{footerNote}</Text>
      </Page>
    </Document>
  );
}
