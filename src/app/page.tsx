"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  ArchivoCartasIcon,
  BuzonPostalIcon,
  CartaLacreIcon,
  ChefSantaIcon,
  EnviarCartaIcon,
  RefreshIcon,
  SelloPoloNorteIcon,
  SparkleIcon,
} from "@/components/NavidadIcons";

interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string | null;
}

interface CartaPostal extends CartaReciente {
  carta?: string;
}

interface CartaApiResponse {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  fecha: string;
}

const MAX_CARTA_LENGTH = 500;

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Salud y familia",
    texto:
      "Querido Santa, este año solo quiero pedir mucha salud, paz y momentos felices junto a mi familia.",
  },
  {
    etiqueta: "Saludo a Rodolfo y los elfos",
    texto:
      "¡Hola Santa! Quiero mandar un abrazo enorme a los elfos del taller y a Rodolfo por guiar el trineo en Nochebuena.",
  },
  {
    etiqueta: "Libro y chocolate",
    texto:
      "Querido Santa, me encantaría recibir un buen libro de aventuras para leer con una taza de chocolate caliente.",
  },
  {
    etiqueta: "Agradecimiento",
    texto:
      "Gracias Santa por la magia de cada diciembre. Espero que el viaje en trineo sea seguro y lleno de estrellas.",
  },
];

function formatearFecha(iso?: string | null): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState<string | null>(null);

  const [tabActiva, setTabActiva] = useState<"postal" | "recientes">("postal");
  const [postalActual, setPostalActual] = useState<CartaPostal | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const cargarCartasRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { cartas?: CartaReciente[] };
        setCartasRecientes(Array.isArray(data.cartas) ? data.cartas : []);
      }
    } catch {
      // Silencioso en carga inicial; el usuario puede reintentar con el botón
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  function aplicarSugerencia(textoSugerido: string) {
    setErrorFormulario(null);
    setCarta((actual) => {
      const limpio = actual.trim();
      if (!limpio) {
        return textoSugerido.slice(0, MAX_CARTA_LENGTH);
      }
      const combinado = `${limpio} ${textoSugerido}`;
      return combinado.slice(0, MAX_CARTA_LENGTH);
    });
  }

  async function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorFormulario(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setErrorFormulario(
        "Por favor completa tu nombre, tu ciudad y tu carta para Santa."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setErrorFormulario(
        `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setTabActiva("postal");

    try {
      const respuestaApi = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await respuestaApi.json()) as {
        carta?: CartaApiResponse;
        respuesta?: string;
        error?: string;
      };

      const respuestaTexto = data.respuesta ?? data.carta?.respuesta;

      if (!respuestaApi.ok || !respuestaTexto) {
        setErrorFormulario(
          data.error ?? "No se pudo entregar tu carta. Intenta nuevamente."
        );
        return;
      }

      const postal: CartaPostal = data.carta
        ? {
            id: data.carta.id,
            nombre: data.carta.nombre,
            ciudad: data.carta.ciudad,
            carta: data.carta.carta,
            respuesta: respuestaTexto,
            createdAt: data.carta.fecha,
          }
        : {
            id: crypto.randomUUID(),
            nombre: nombreLimpio,
            ciudad: ciudadLimpia,
            carta: cartaLimpia,
            respuesta: respuestaTexto,
            createdAt: new Date().toISOString(),
          };

      setPostalActual(postal);
      setNombre("");
      setCiudad("");
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setErrorFormulario(
        "Ocurrió un problema de conexión con el Polo Norte. Inténtalo de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,_#FFFDF9_0%,_#F8F0E3_52%,_#EFE1CE_100%)]">
      {/* Fondo decorativo sutil de Navidad y Chef Santa (no compite con las tarjetas) */}
      <div
        className="pointer-events-none fixed inset-0 chef-santa-pattern"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_20%_0%,_rgba(155,28,28,0.06),_transparent_55%),radial-gradient(circle_at_80%_0%,_rgba(22,101,52,0.06),_transparent_55%)]"
        aria-hidden="true"
      />

      {/* Franja superior decorativa */}
      <div className="relative z-10 h-2 w-full postal-stripe" aria-hidden="true" />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Encabezado */}
        <header className="mb-8 text-center lg:mb-10">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#FFFDF9]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#9B1C1C] shadow-sm backdrop-blur-sm">
            <ChefSantaIcon className="h-4 w-4 text-[#9B1C1C]" />
            <span>Cocina &amp; Servicio Postal del Polo Norte</span>
            <SparkleIcon className="h-3.5 w-3.5 text-[#B45309]" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#7F1D1D] sm:text-4xl lg:text-5xl">
            La Correspondencia de Santa
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#5C3D2E] sm:text-lg">
            Un rincón navideño para compartir tus deseos con familia y amigos, y
            recibir una postal recién horneada desde la cocina de Chef Santa.
          </p>
        </header>

        {/* Diseño en dos paneles */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="rounded-2xl border border-[#DFCBB5] bg-[#FFFDF9]/95 p-5 shadow-[0_20px_50px_-24px_rgba(68,35,20,0.22)] backdrop-blur-sm sm:p-7 lg:col-span-5"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#EFE3D3] pb-4">
              <div>
                <h2
                  id="titulo-formulario"
                  className="font-serif text-xl font-bold text-[#2C1810] sm:text-2xl"
                >
                  Escribe tu carta
                </h2>
                <p className="mt-0.5 text-sm text-[#6B4C3B]">
                  Completa los datos para enviarla al Polo Norte
                </p>
              </div>
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FECACA] bg-gradient-to-br from-[#FEF2F2] to-[#FDE8E8] text-[#9B1C1C] shadow-sm"
                aria-hidden="true"
              >
                <CartaLacreIcon className="h-7 w-7" />
              </span>
            </div>

            <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
              {/* Fila 1: Tu nombre y Tu ciudad */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-1.5 block text-sm font-semibold text-[#3B2314]"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    maxLength={80}
                    value={nombre}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      if (errorFormulario) setErrorFormulario(null);
                    }}
                    placeholder="Ej. Sofía Ramírez"
                    className="w-full rounded-xl border border-[#D8C3AD] bg-white px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#9C8270] transition focus:border-[#9B1C1C] focus:outline-none focus:ring-2 focus:ring-[#9B1C1C]/20 sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ciudad"
                    className="mb-1.5 block text-sm font-semibold text-[#3B2314]"
                  >
                    Tu ciudad
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    required
                    maxLength={80}
                    value={ciudad}
                    onChange={(e) => {
                      setCiudad(e.target.value);
                      if (errorFormulario) setErrorFormulario(null);
                    }}
                    placeholder="Ej. Monterrey"
                    className="w-full rounded-xl border border-[#D8C3AD] bg-white px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#9C8270] transition focus:border-[#9B1C1C] focus:outline-none focus:ring-2 focus:ring-[#9B1C1C]/20 sm:text-base"
                  />
                </div>
              </div>

              {/* Fila 2: Texto de la carta */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="carta"
                    className="block text-sm font-semibold text-[#3B2314]"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      caracteresRestantes <= 40
                        ? "bg-[#FEF2F2] text-[#9B1C1C]"
                        : "bg-[#F5ECE0] text-[#6B4C3B]"
                    }`}
                  >
                    {carta.length}/{MAX_CARTA_LENGTH}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  required
                  rows={5}
                  maxLength={MAX_CARTA_LENGTH}
                  value={carta}
                  onChange={(e) => {
                    setCarta(e.target.value);
                    if (errorFormulario) setErrorFormulario(null);
                  }}
                  placeholder="Cuéntale a Santa cómo ha sido tu año, tus buenos deseos o qué te gustaría compartir esta Navidad..."
                  className="w-full resize-y rounded-xl border border-[#D8C3AD] bg-white px-4 py-3 text-base leading-relaxed text-[#2C1810] placeholder:text-[#9C8270] transition focus:border-[#9B1C1C] focus:outline-none focus:ring-2 focus:ring-[#9B1C1C]/20"
                />
              </div>

              {/* Fila 3: Chips de sugerencias rápidas */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B4C3B]">
                  <SparkleIcon className="h-3.5 w-3.5 text-[#B45309]" />
                  Sugerencias rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia.etiqueta}
                      type="button"
                      onClick={() => aplicarSugerencia(sugerencia.texto)}
                      className="rounded-full border border-[#D8C3AD] bg-[#FAF6F0] px-3 py-1.5 text-xs font-medium text-[#4A2E1F] transition hover:border-[#9B1C1C] hover:bg-[#FEF2F2] hover:text-[#7F1D1D] focus:outline-none focus:ring-2 focus:ring-[#9B1C1C]/30"
                    >
                      + {sugerencia.etiqueta}
                    </button>
                  ))}
                </div>
              </div>

              {errorFormulario && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#7F1D1D]"
                >
                  {errorFormulario}
                </div>
              )}

              {/* Fila 4: Botón de envío */}
              <button
                type="submit"
                disabled={enviando}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#9B1C1C] to-[#7F1D1D] px-5 py-3.5 text-base font-bold text-white shadow-md shadow-[#7F1D1D]/20 transition hover:from-[#861616] hover:to-[#6B1616] focus:outline-none focus:ring-2 focus:ring-[#9B1C1C] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
              >
                <EnviarCartaIcon className="h-5 w-5" />
                {enviando
                  ? "Enviando al Polo Norte..."
                  : "Enviar carta al Polo Norte"}
              </button>
            </form>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section
            aria-label="Buzón postal navideño"
            className="overflow-hidden rounded-2xl border border-[#DFCBB5] bg-[#FFFDF9]/95 shadow-[0_20px_50px_-24px_rgba(68,35,20,0.22)] backdrop-blur-sm lg:col-span-7"
          >
            {/* Cabecera del buzón y pestañas integradas */}
            <div className="border-b border-[#EFE3D3] bg-gradient-to-b from-[#FAF1E4] to-[#F7ECDC] px-5 py-4 sm:px-7 sm:py-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#166534] to-[#14532D] text-white shadow-sm ring-1 ring-[#14532D]/20"
                    aria-hidden="true"
                  >
                    <BuzonPostalIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#2C1810]">
                      Buzón Postal Navideño
                    </h2>
                    <p className="text-xs text-[#6B4C3B]">
                      Respuestas oficiales desde la cocina de Santa
                    </p>
                  </div>
                </div>

                {/* Barra segmentada integrada */}
                <div
                  role="tablist"
                  aria-label="Vistas del buzón"
                  className="inline-flex w-full rounded-xl bg-[#EADBC8]/85 p-1 ring-1 ring-[#D8C3AD]/70 sm:w-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "postal"}
                    onClick={() => setTabActiva("postal")}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#9B1C1C]/30 sm:flex-initial ${
                      tabActiva === "postal"
                        ? "bg-[#FFFDF9] text-[#9B1C1C] shadow-sm ring-1 ring-[#E5D5C3]/80"
                        : "text-[#5C3D2E] hover:text-[#2C1810]"
                    }`}
                  >
                    <CartaLacreIcon className="h-4 w-4" />
                    <span>Postal de Santa</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "recientes"}
                    onClick={() => setTabActiva("recientes")}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 sm:flex-initial ${
                      tabActiva === "recientes"
                        ? "bg-[#FFFDF9] text-[#14532D] shadow-sm ring-1 ring-[#E5D5C3]/80"
                        : "text-[#5C3D2E] hover:text-[#2C1810]"
                    }`}
                  >
                    <ArchivoCartasIcon className="h-4 w-4" />
                    <span>Cartas recientes</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        tabActiva === "recientes"
                          ? "bg-[#DCFCE7] text-[#14532D]"
                          : "bg-[#DFCBB5]/80 text-[#3B2314]"
                      }`}
                    >
                      {cartasRecientes.length}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Contenido del buzón */}
            <div className="p-5 sm:p-7">
              {tabActiva === "postal" && (
                <div>
                  {enviando ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-[#D8C3AD] bg-[#FAF6F0]/80 p-8 text-center"
                    >
                      <div className="mb-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-2xl bg-gradient-to-br from-[#9B1C1C] to-[#7F1D1D] text-white shadow-md">
                        <ChefSantaIcon className="h-9 w-9" />
                      </div>
                      <p className="font-serif text-xl font-bold text-[#7F1D1D]">
                        Los elfos están entregando tu carta...
                      </p>
                      <p className="mt-2 max-w-sm text-sm text-[#5C3D2E]">
                        Chef Santa hizo una pausa junto al horno y ya tomó su
                        pluma para escribirte.
                      </p>
                    </div>
                  ) : postalActual ? (
                    <article className="overflow-hidden rounded-xl border border-[#DFCBB5] bg-[#FFFDF8] shadow-sm">
                      {/* Borde postal */}
                      <div className="h-2.5 w-full postal-stripe" aria-hidden="true" />

                      <div className="p-5 sm:p-7">
                        {/* Cabecera de la postal */}
                        <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE3D3] pb-4">
                          <div>
                            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#14532D]">
                              <SparkleIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                              Correo Aéreo · Polo Norte
                            </p>
                            <p className="mt-1.5 text-sm font-semibold text-[#3B2314]">
                              Para:{" "}
                              <span className="text-[#9B1C1C]">
                                {postalActual.nombre}
                              </span>{" "}
                              <span className="font-normal text-[#6B4C3B]">
                                ({postalActual.ciudad})
                              </span>
                            </p>
                            {postalActual.createdAt && (
                              <p className="mt-0.5 text-xs text-[#6B4C3B]">
                                Recibida el{" "}
                                {formatearFecha(postalActual.createdAt)}
                              </p>
                            )}
                          </div>

                          {/* Sello postal ilustrado */}
                          <div className="flex flex-col items-center">
                            <SelloPoloNorteIcon className="h-14 w-14" />
                            <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9B1C1C]">
                              Chef Santa
                            </span>
                          </div>
                        </div>

                        {/* Mensaje de Santa */}
                        <div className="whitespace-pre-line font-serif text-base leading-relaxed text-[#2C1810] sm:text-[17px]">
                          {postalActual.respuesta}
                        </div>

                        {/* Extracto de la carta enviada */}
                        {postalActual.carta && (
                          <div className="mt-6 rounded-xl border border-[#EFE3D3] bg-[#FAF6F0] p-4">
                            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#6B4C3B]">
                              Tu carta enviada:
                            </p>
                            <p className="text-sm italic text-[#4A2E1F]">
                              “{postalActual.carta}”
                            </p>
                          </div>
                        )}
                      </div>
                    </article>
                  ) : (
                    <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-[#D8C3AD] bg-[#FAF6F0]/80 p-8 text-center">
                      <span
                        className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5D5C3] bg-[#FFFDF9] text-[#9B1C1C] shadow-sm"
                        aria-hidden="true"
                      >
                        <BuzonPostalIcon className="h-9 w-9" />
                      </span>
                      <h3 className="font-serif text-xl font-bold text-[#2C1810]">
                        Tu buzón está esperando tu carta
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C3D2E]">
                        Completa el formulario de la izquierda y presiona{" "}
                        <strong className="font-semibold text-[#7F1D1D]">
                          “Enviar carta al Polo Norte”
                        </strong>{" "}
                        para recibir aquí la postal personalizada de Chef Santa.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {tabActiva === "recientes" && (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-[#5C3D2E]">
                      Últimas cartas recibidas en el buzón del Polo Norte
                    </p>
                    <button
                      type="button"
                      onClick={() => void cargarCartasRecientes()}
                      disabled={cargandoRecientes}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8C3AD] bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#3B2314] transition hover:border-[#9B1C1C] hover:text-[#7F1D1D] disabled:opacity-60"
                    >
                      <RefreshIcon
                        className={`h-3.5 w-3.5 ${
                          cargandoRecientes ? "animate-spin" : ""
                        }`}
                      />
                      {cargandoRecientes ? "Actualizando..." : "Actualizar"}
                    </button>
                  </div>

                  {cargandoRecientes && cartasRecientes.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#D8C3AD] bg-[#FAF6F0]/80 p-8 text-center text-sm text-[#5C3D2E]">
                      Cargando cartas recientes...
                    </div>
                  ) : cartasRecientes.length === 0 ? (
                    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-[#D8C3AD] bg-[#FAF6F0]/80 p-8 text-center">
                      <span
                        className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5D5C3] bg-[#FFFDF9] text-[#14532D] shadow-sm"
                        aria-hidden="true"
                      >
                        <ChefSantaIcon className="h-8 w-8" />
                      </span>
                      <p className="font-serif text-lg font-semibold text-[#2C1810]">
                        Aún no hay cartas en el buzón
                      </p>
                      <p className="mt-1 text-sm text-[#5C3D2E]">
                        ¡Sé la primera persona en escribirle a Santa hoy!
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {cartasRecientes.map((item) => (
                        <li
                          key={item.id}
                          className="rounded-xl border border-[#E5D5C3] bg-[#FAF6F0]/75 p-4 transition hover:border-[#C9AD90] hover:bg-[#FAF6F0]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEF2F2] text-xs font-bold text-[#9B1C1C] ring-1 ring-[#FECACA]"
                                aria-hidden="true"
                              >
                                {item.nombre.charAt(0).toUpperCase() || "S"}
                              </span>
                              <div>
                                <span className="font-semibold text-[#2C1810]">
                                  {item.nombre}
                                </span>{" "}
                                <span className="text-sm text-[#6B4C3B]">
                                  · {item.ciudad}
                                </span>
                              </div>
                            </div>
                            <span className="text-xs text-[#6B4C3B]">
                              {formatearFecha(item.createdAt)}
                            </span>
                          </div>
                          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4A2E1F]">
                            {item.respuesta}
                          </p>
                          <div className="mt-3 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                setPostalActual(item);
                                setTabActiva("postal");
                              }}
                              className="text-xs font-semibold text-[#9B1C1C] underline-offset-4 hover:underline"
                            >
                              Ver postal de Santa →
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        <footer className="mt-10 text-center text-xs text-[#7C5D4B]">
          Hecho con cariño navideño para compartir deseos en familia y entre amigos · Cocina del Polo Norte
        </footer>
      </main>
    </div>
  );
}
