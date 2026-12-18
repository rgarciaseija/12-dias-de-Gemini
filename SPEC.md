# SPEC.md — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web festiva donde las personas pueden escribirle una carta a Santa Claus indicando su nombre, ciudad y mensaje, y recibir de inmediato una respuesta en formato de postal navideña desde el Polo Norte, además de consultar las cartas recientes enviadas por otros visitantes.

---

## 2. Stack técnico

- **Framework**: Next.js 15 (App Router, `output: "standalone"`)
- **Lenguaje**: TypeScript (`strict: true`)
- **Estilos**: Tailwind CSS 3 + PostCSS + Google Fonts (`Plus Jakarta Sans` y `Lora`)
- **Runtime / Contenedor**: Node.js 20 (`node:20-alpine` en Docker)
- **Despliegue objetivo**: Google Cloud Run (puerto `8080`, host `0.0.0.0`)

---

## 3. Funcionalidades

### Formulario de envío (`src/app/page.tsx`)
- Diseño responsivo en dos paneles (apilado en móvil y en dos columnas en escritorio) con estética navideña cálida y alto contraste.
- Tres campos obligatorios:
  - **Tu nombre** (`nombre`)
  - **Tu ciudad** (`ciudad`)
  - **Tu carta para Santa** (`carta`, con contador en tiempo real y límite máximo de **500 caracteres**)
- **Chips de sugerencias rápidas**: botones que permiten rellenar o complementar el texto de la carta con un clic.
- Botón **"Enviar carta al Polo Norte"** con validación en cliente y servidor (campos no vacíos y longitud máxima de 500 caracteres).
- Estado de carga visible al enviar: *"Los elfos están entregando tu carta..."*.

### Postal de Santa (`src/app/page.tsx`, `src/lib/santa.ts`)
- Pestaña **"Postal de Santa"** en el panel derecho (buzón postal navideño).
- Muestra un estado inicial de bienvenida antes del primer envío y, al recibir respuesta de `POST /api/carta`, despliega una postal con franja postal, sello del Polo Norte, destinatario (`nombre` y `ciudad`), fecha, mensaje de Santa y un extracto de la carta enviada.
- La respuesta es generada por `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` eligiendo entre plantillas cálidas en español que mencionan el nombre, la ciudad, a los elfos, a Rodolfo o al trineo, y agradecen la carta.

### Cartas recientes (`src/app/page.tsx`, `src/app/api/carta/route.ts`)
- Pestaña **"Cartas recientes"** con contador de cartas almacenadas y botón para actualizar manualmente.
- Consulta `GET /api/carta` al cargar la página y después de cada envío exitoso.
- Lista las cartas guardadas en memoria (hasta 50 registros, ordenados del más reciente al más antiguo) e incluye el enlace **"Ver postal de Santa →"** para abrir cualquier postal en la pestaña principal.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts    # Endpoints GET y POST /api/carta
│   │   ├── globals.css         # Directivas Tailwind y clase .postal-stripe
│   │   ├── layout.tsx          # Layout raíz, metadatos y fuentes Google
│   │   └── page.tsx            # Interfaz principal en dos paneles
│   └── lib/
│       └── santa.ts            # generarRespuesta() y almacén en memoria
├── .dockerignore               # Exclusiones para Docker
├── .gcloudignore               # Exclusiones para Google Cloud Run / Cloud Build
├── .gitignore                  # Exclusiones de Git (incluye .env*)
├── Dockerfile                  # Build multi-etapa para Cloud Run (0.0.0.0:8080)
├── next.config.ts              # Configuración Next.js con output: 'standalone'
├── package.json                # Dependencias y scripts
├── postcss.config.mjs          # Configuración PostCSS
├── SPEC.md                     # Especificación técnica del proyecto
├── tailwind.config.ts          # Configuración Tailwind CSS
└── tsconfig.json               # Configuración TypeScript
```

---

## 5. Cómo correr en local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```
   *(En Windows PowerShell con ejecución de scripts restringida, usar `npm.cmd install`.)*

2. **Modo desarrollo**:
   ```bash
   npm run dev
   ```
   Abrir `http://localhost:3000` en el navegador.

3. **Build y ejecución en modo producción (`standalone`)**:
   ```bash
   npm run build
   node .next/standalone/server.js
   ```
   *(Nota: para servir también los archivos estáticos desde `standalone` en local, copiar `.next/static` dentro de `.next/standalone/.next/static`, tal como lo hace el `Dockerfile`.)*

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, `Dockerfile` multi-etapa escuchando en `0.0.0.0:8080`, `.dockerignore` y `.gcloudignore`.

1. **Despliegue directo desde el código fuente**:
   ```bash
   gcloud run deploy correspondencia-santa \
     --source . \
     --region us-central1 \
     --allow-unauthenticated
   ```

2. **Despliegue alternativo construyendo la imagen con Docker / Artifact Registry**:
   ```bash
   docker build -t gcr.io/<PROJECT_ID>/correspondencia-santa .
   docker push gcr.io/<PROJECT_ID>/correspondencia-santa
   gcloud run deploy correspondencia-santa \
     --image gcr.io/<PROJECT_ID>/correspondencia-santa \
     --region us-central1 \
     --platform managed \
     --allow-unauthenticated
   ```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora**: La función `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` utiliza plantillas locales en español. Se aisló detrás de una firma limpia (y se invoca con `await` en `src/app/api/carta/route.ts`) para poder sustituirla por una llamada a un modelo de IA sin cambiar la API ni el frontend.
- **Almacenamiento en memoria**: Las cartas se guardan en un arreglo en memoria (`globalThis.__correspondenciaSantaStore` con límite de 50 elementos) para simplificar la primera versión sin requerir base de datos externa. Esto implica que los datos se reinician si la instancia se detiene o escala a cero en Cloud Run.
- **Modo `standalone` y contenedor ligero**: Se configuró `output: "standalone"` y un `Dockerfile` multi-etapa basado en `node:20-alpine` con usuario no-root (`nextjs`) para reducir el tamaño de la imagen y acelerar el arranque en frío en Cloud Run.
- **`force-dynamic` en `/api/carta`**: Se desactivó el cacheo estático en la ruta de API para que `GET /api/carta` siempre devuelva el estado actual de las cartas en memoria.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda**: Reemplazar el cuerpo de `generarRespuesta` en `src/lib/santa.ts` por una integración con un LLM (por ejemplo, la API de Gemini) para generar respuestas personalizadas según el contenido real de cada carta, manteniendo un fallback seguro ante errores o cuotas.
- **Guardar las cartas de forma permanente**: Sustituir el almacén en memoria por una base de datos persistente (por ejemplo, Cloud Firestore, Cloud SQL o BigQuery/Supabase) para conservar el historial entre reinicios y múltiples réplicas de Cloud Run.
- **Moderación y control de abuso**: Incorporar validación/moderación de contenido antes de publicar cartas en la pestaña "Cartas recientes" y limitar la tasa de envíos (rate limiting) si la aplicación se abre al público general.
