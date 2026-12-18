import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Gorro de Chef Santa con hoja de acebo */
export function ChefSantaIcon({ className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M9 19.5V15.2C6.8 14.7 5.5 12.8 5.8 10.6C6.1 8.3 8.1 6.8 10.4 7C11.5 4.9 13.7 3.7 16 3.7C18.3 3.7 20.5 4.9 21.6 7C23.9 6.8 25.9 8.3 26.2 10.6C26.5 12.8 25.2 14.7 23 15.2V19.5H9Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect
        x="8"
        y="19.5"
        width="16"
        height="5"
        rx="2"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M12.5 19.5V24.5M16 19.5V24.5M19.5 19.5V24.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="22.5" cy="8.5" r="2.1" fill="#9B1C1C" />
      <path
        d="M24.2 7.2C25.5 6.4 26.8 6.8 27.3 7.8C26.1 8.5 25 8.4 24.2 7.2Z"
        fill="#166534"
      />
    </svg>
  );
}

/** Sobre con sello de lacre navideño */
export function CartaLacreIcon({ className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect
        x="3.5"
        y="6.5"
        width="25"
        height="19"
        rx="3"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M4.5 8L14.8 15.6C15.5 16.1 16.5 16.1 17.2 15.6L27.5 8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="17.5" r="3.8" fill="#9B1C1C" stroke="#FFFDF9" strokeWidth="1.2" />
      <path
        d="M16 15.7L16.5 16.8L17.7 17L16.8 17.8L17 19L16 18.4L15 19L15.2 17.8L14.3 17L15.5 16.8L16 15.7Z"
        fill="#FDE68A"
      />
    </svg>
  );
}

/** Buzón postal navideño */
export function BuzonPostalIcon({ className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M7 14C7 9.6 10.6 6 15 6H18.5C22.4 6 25.5 9.1 25.5 13V22.5C25.5 23.3 24.8 24 24 24H8C7.2 24 6.5 23.3 6.5 22.5V14H7Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13 6V24" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.5 12H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 24V28M19 24V28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M25.5 12.5H28.5V9.5H25.5" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Sello postal circular del Polo Norte */
export function SelloPoloNorteIcon({ className = "h-12 w-12", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="32" cy="32" r="28" stroke="#9B1C1C" strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx="32" cy="32" r="22" stroke="#9B1C1C" strokeWidth="1.4" fill="#FEF2F2" />
      <path
        d="M23 36V31.5C20.5 30.9 19 28.8 19.3 26.3C19.7 23.7 22 22 24.6 22.2C25.9 19.8 28.4 18.4 31 18.4C33.6 18.4 36.1 19.8 37.4 22.2C40 22 42.3 23.7 42.7 26.3C43 28.8 41.5 30.9 39 31.5V36H23Z"
        fill="#FFFDF9"
        stroke="#9B1C1C"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="22" y="36" width="18" height="5" rx="1.8" fill="#9B1C1C" fillOpacity="0.15" stroke="#9B1C1C" strokeWidth="1.8" />
      <circle cx="39.5" cy="23.5" r="2.4" fill="#166534" />
      <path d="M18 46.5H46" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Estrella / chispa mágica */
export function SparkleIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12 2.5L14.2 8.8L20.5 11L14.2 13.2L12 19.5L9.8 13.2L3.5 11L9.8 8.8L12 2.5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ícono de envío / avión de papel festivo */
export function EnviarCartaIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M21 3L10 14M21 3L14.5 21L10 14M21 3L3 9.5L10 14"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ícono de actualizar */
export function RefreshIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M20 11A8 8 0 0 0 6.3 5.3L4 7.5M4 4V7.5H7.5M4 13A8 8 0 0 0 17.7 18.7L20 16.5M20 20V16.5H16.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ícono de lista / archivo de cartas */
export function ArchivoCartasIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4 7.5C4 6.1 5.1 5 6.5 5H17.5C18.9 5 20 6.1 20 7.5V16.5C20 17.9 18.9 19 17.5 19H6.5C5.1 19 4 17.9 4 16.5V7.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M4 10H20M9 14H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
