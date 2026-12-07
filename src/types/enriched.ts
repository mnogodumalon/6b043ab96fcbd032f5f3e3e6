import type { Fortbildungsantraege, RueckmeldungenDerLeitungskraefte } from './app';

export type EnrichedFortbildungsantraege = Fortbildungsantraege & {
  antragstellerName: string;
  leitungskraftName: string;
};

export type EnrichedRueckmeldungenDerLeitungskraefte = RueckmeldungenDerLeitungskraefte & {
  antragName: string;
  leitungskraftName: string;
};
