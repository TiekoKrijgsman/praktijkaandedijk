import { treatments } from "@/data/treatments";

/**
 * Price and duration of one treatment from data/treatments.ts, for use in
 * running text ("€ 38" -> "€38"). Throws when the treatment or its price is
 * missing, so a rename fails the build instead of publishing a broken sentence.
 */
function treatmentText(title: string): { price: string; time?: string } {
  const treatment = treatments.find((t) => t.title === title);
  if (!treatment?.currentPrice) {
    throw new Error(`No price for "${title}" in data/treatments.ts`);
  }
  return { price: treatment.currentPrice.replace(/\s/g, ""), time: treatment.time };
}

export const pedicure = treatmentText("Pedicure Behandeling");
export const spa = treatmentText("Spa Behandeling");
