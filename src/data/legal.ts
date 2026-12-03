// Consumer-law facts the legal page and the footer show. Copied from studio-engine
// (foundation/engine/legal.ts, official sources read 2026-11-29); recheck them each January.
import type { LocalizedString } from "@/types/common";

/**
 * The electronic complaints book's platform. Every business's website shows access to it, visibly
 * and prominently (DL 156/2005 art. 5.º-B(2)). The DGC's logo rules say to link it here.
 */
export const COMPLAINTS_BOOK_URL = "https://www.livroreclamacoes.pt/inicio";

/**
 * The DGC's badge in white, one of the four colours its manual allows (red, blue, white, black).
 * The DGC's download has no white file: this is its black "positive" one turned white, with the
 * shapes untouched. The badge must contrast with the background (white is ~14:1 on granite).
 */
export const COMPLAINTS_BOOK_BADGE = { src: "/complaints-book/white-positive.png", width: 140, height: 58 };

/** The data protection authority a visitor can complain to (GDPR art. 13(2)(d)). */
export const DATA_PROTECTION_AUTHORITY = { name: "CNPD", url: "https://www.cnpd.pt/" };

/**
 * Who is responsible for each house's guests' data (GDPR art. 13(1)(a)): each house's holder on the
 * public register (docs/legal/README.md). null = not confirmed yet: the legal page shows it as pending.
 */
export const DATA_CONTROLLERS: Record<string, string | null> = {
  "casa-do-moinho": "João António Machado Dias",
  "casa-de-campo-o-castelo": "A Toucinheira – Indústria Hoteleira, Lda",
};

/**
 * Email addresses for privacy requests, per house (none = phone only). Cloudflare Email Routing on
 * the .pt forwards each one to the owner's own inbox (docs/LAUNCH.md, "Email").
 */
export const PRIVACY_EMAILS: Record<string, string> = {
  "casa-do-moinho": "info@alojamentomontalegre.pt",
};

/** The date of the current legal texts, shown as the privacy notice's last update. */
export const LEGAL_TEXTS_DATE = "2026-12-02";

/** The consumer portal (DGC), which keeps the official list of arbitration centres. */
export const CONSUMER_PORTAL_URL = "https://www.consumidor.gov.pt/";

export interface ArbitrationCentre {
  code: string;
  /** The area it covers, as the DGC's map labels it. */
  area: LocalizedString;
  url: string;
}

/**
 * Consumer arbitration centres (Lei 144/2015 art. 18; since Lei 63/2019, arbitration is binding on
 * the business for disputes up to €5,000 when the consumer chooses it). The general centres as the
 * DGC lists them: the national centre first, then north to south. Montalegre (Vila Real district)
 * has no regional centre, so CNIACC is the one that covers it.
 */
export const ARBITRATION_CENTRES: ArbitrationCentre[] = [
  { code: "CNIACC", area: { pt: "centro nacional", en: "national centre" }, url: "https://www.cniacc.pt/" },
  { code: "CIAB", area: { pt: "Braga e Viana do Castelo", en: "Braga and Viana do Castelo" }, url: "https://ciab.pt/" },
  { code: "TRIAVE", area: { pt: "Ave, Tâmega e Sousa", en: "Ave, Tâmega and Sousa" }, url: "https://www.triave.pt/" },
  { code: "CICAP", area: { pt: "Porto", en: "Porto" }, url: "https://cicap.pt/" },
  { code: "CACRC", area: { pt: "Coimbra", en: "Coimbra" }, url: "https://cacrc.pt/" },
  { code: "CACCL", area: { pt: "Lisboa", en: "Lisbon" }, url: "https://www.centroarbitragemlisboa.pt/" },
  { code: "CAUAL", area: { pt: "todo o país", en: "all of Portugal" }, url: "https://arbitragem.grupoautonoma.pt/" },
  { code: "CIMAAL", area: { pt: "Algarve", en: "Algarve" }, url: "https://consumoalgarve.pt/" },
  { code: "CACC RAM", area: { pt: "Madeira", en: "Madeira" }, url: "https://www.madeira.gov.pt/cacc/" },
  { code: "CIMARA", area: { pt: "Açores", en: "Azores" }, url: "https://ocimara.pt/" },
];

/** A web address as people read it: "ciab.pt", "madeira.gov.pt/cacc". */
export function bareUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}
