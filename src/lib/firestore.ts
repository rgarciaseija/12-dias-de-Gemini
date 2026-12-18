import { FieldValue, Firestore } from "@google-cloud/firestore";

export const CARTAS_COLLECTION = "cartas";

const globalForFirestore = globalThis as typeof globalThis & {
  __correspondenciaSantaFirestore?: Firestore;
};

/**
 * Devuelve una instancia singleton de Firestore configurada con
 * Application Default Credentials (ADC) para uso exclusivo en el servidor.
 */
export function getFirestore(): Firestore {
  if (!globalForFirestore.__correspondenciaSantaFirestore) {
    globalForFirestore.__correspondenciaSantaFirestore = new Firestore({
      projectId: process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-l2tw54",
    });
  }

  return globalForFirestore.__correspondenciaSantaFirestore;
}

export { FieldValue };
