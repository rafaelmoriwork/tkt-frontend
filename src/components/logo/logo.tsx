import { cn } from "@/configs/utils";

/**
 * Logo TkT — versão "Ligado": uma barra única com recortes de ingresso nas
 * pontas liga os dois T, e o k fica pendurado. Branco sobre o roxo do tema.
 * O tamanho vem da altura (padrão h-11); a largura acompanha.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-11 items-center rounded-md bg-primary px-3 text-primary-foreground",
        className,
      )}
    >
      <svg
        viewBox="-2 -2 274 114"
        role="img"
        aria-label="TkT"
        className="h-[55%] w-auto shrink-0 fill-current"
      >
        <path d="M0 0H270V2A9 9 0 0 0 270 20V22H0V20A9 9 0 0 0 0 2Z" />
        <rect x="29" y="0" width="22" height="110" />
        <rect x="219" y="0" width="22" height="110" />
        <rect x="95" y="22" width="22" height="88" />
        <polygon points="117,62 148,40 176,40 117,90" />
        <polygon points="128,80 146,66 184,110 154,110" />
      </svg>
    </span>
  );
}
