import { Timestamp } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { CARTAS_COLLECTION, getFirestore } from "@/lib/firestore";

export const dynamic = "force-dynamic";

export interface CartaRecienteDTO {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string | null;
}

function serializeCreatedAt(value: unknown): string | null {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "string") {
    return value;
  }
  return null;
}

export async function GET() {
  try {
    const db = getFirestore();
    const snapshot = await db
      .collection(CARTAS_COLLECTION)
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas: CartaRecienteDTO[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: serializeCreatedAt(data.createdAt),
      };
    });

    return NextResponse.json({ cartas }, { status: 200 });
  } catch (error) {
    console.error("Error al obtener las cartas recientes desde Firestore:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar las cartas recientes." },
      { status: 500 }
    );
  }
}
