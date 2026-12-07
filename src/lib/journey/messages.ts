/**
 * Required-field messages — WRITTEN BY THE BUILD AGENT, never by a heuristic.
 *
 * The layer knows two things about an empty required field: that it is
 * required and what its label is. Out of that it can only say „„Anreise" ist
 * ein Pflichtfeld". What the person should do instead („Bitte einen Gast
 * auswählen.") is meaning, and meaning is the agent's: the Phase-2 orchestrator
 * writes one short instruction per required field — what is needed, not why — to
 * `.intents-staging/messages.json`, the integration step validates it against
 * the app metadata and renders it into the block below. Scaffold updates keep
 * the block. Do not edit outside the markers.
 *
 * Every door reads this and nothing else: `useStepForm` (flows and public
 * pages), the generated {Entity}Dialog and the public form's server-error line.
 * A field without a sentence falls back to the label sentence — never to a
 * bare „Dieses Feld ist erforderlich".
 *
 * Required fields per entity (from the base view):
 *   - standorte: bezeichnung (Standort)
 *   - personen: vorname (Vorname), nachname (Nachname), rolle (Rolle)
 *   - fortbildungsantraege: antragsteller (Antragsteller/in), titel (Titel der Veranstaltung), veranstalter (Veranstalter), ort (Ort der Veranstaltung oder digitales Format), beginn (Beginn), ende (Ende), gesamtkosten (Gesamtkosten (€)), leitungskraft (Zuständige Leitungskraft), status (Status)
 *   - rueckmeldungen_der_leitungskraefte: antrag (Fortbildungsantrag), leitungskraft (Leitungskraft), entscheidung (Rückmeldung)
 */
import { t, tx } from '@/i18n';
import { labelOf, type EntityKey } from './rules';

/** The writable fields of each entity — the keys a message may address (generated). */
export interface MessageFields {
  "standorte": "bezeichnung";
  "personen": "vorname" | "nachname" | "email" | "rolle" | "abteilung" | "standort";
  "fortbildungsantraege": "antragsteller" | "titel" | "veranstalter" | "ort" | "zielgruppe" | "beginn" | "ende" | "arbeitsbefreiung_tage" | "arbeitsbefreiung_stunden" | "kosten_unterkunft_verpflegung" | "kursgebuehren" | "fahrtkosten" | "gesamtkosten" | "ausschreibung" | "ausschreibung_link" | "leitungskraft" | "weitere_leitungskraefte" | "status" | "genehmigung_vorschlag" | "kategorie" | "fortbildungstage" | "fortbildungsstunden" | "dienstbefreiung_tage" | "dienstbefreiung_stunden" | "kostenuebernahme" | "eigenanteil" | "restanspruch_tage" | "beginn_zeitraum" | "bemerkung" | "genehmigt_am" | "mitteilung_antragsteller" | "tatsaechliche_kosten" | "abrechnung_datum" | "abrechnung_bemerkung" | "zahlungsart" | "zahlungsbetrag" | "zahlungseingang" | "zahlungseingang_datum" | "abschluss_datum";
  "rueckmeldungen_der_leitungskraefte": "antrag" | "leitungskraft" | "entscheidung" | "kommentar" | "datum";
}
export type MessageFieldKey<E extends EntityKey> = E extends keyof MessageFields ? MessageFields[E] : never;

export const REQUIRED_MESSAGES: { [E in EntityKey]?: Partial<Record<MessageFieldKey<E>, string>> } = {
  // <custom:messages>
  personen: { vorname: "Bitte den Vornamen eingeben.", nachname: "Bitte den Nachnamen eingeben.", rolle: "Bitte die Rolle wählen." },
  standorte: { bezeichnung: "Bitte den Standort benennen." },
  fortbildungsantraege: { antragsteller: "Bitte die antragstellende Person auswählen.", titel: "Bitte den Titel der Veranstaltung eingeben.", veranstalter: "Bitte den Veranstalter eingeben.", ort: "Bitte den Ort oder das digitale Format eingeben.", beginn: "Bitte Beginn mit Uhrzeit wählen.", ende: "Bitte Ende mit Uhrzeit wählen.", gesamtkosten: "Bitte die Gesamtkosten eingeben.", leitungskraft: "Bitte die zuständige Leitungskraft auswählen.", status: "Bitte den Status wählen." },
  rueckmeldungen_der_leitungskraefte: { antrag: "Bitte einen Fortbildungsantrag auswählen.", leitungskraft: "Bitte eine Leitungskraft auswählen.", entscheidung: "Bitte Zustimmung, Rückfrage oder Kommentar wählen." },
  // </custom:messages>
};

/** The sentence shown when `key` of `entity` is required and empty — the
 *  agent's own text (translated at runtime like every page string), else the
 *  label sentence. Call it while rendering, not at module scope. */
export function requiredMessage(entity: EntityKey, key: string): string {
  const own = (REQUIRED_MESSAGES as Record<string, Record<string, string | undefined> | undefined>)[entity]?.[key];
  if (own && own.trim()) return tx(own);
  return t('v_required', { label: labelOf(entity, key) });
}

/** True when the agent wrote a sentence for the field. */
export function hasOwnMessage(entity: EntityKey, key: string): boolean {
  const own = (REQUIRED_MESSAGES as Record<string, Record<string, string | undefined> | undefined>)[entity]?.[key];
  return Boolean(own && own.trim());
}
