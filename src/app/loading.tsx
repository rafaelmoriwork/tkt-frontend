import { Hourglass } from "lucide-react";

const CICLO = "3s";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-dvh items-center justify-center">
      <Hourglass aria-hidden="true" className="size-12 text-primary">
        <defs>
          <clipPath id="loading-areia-topo">
            <rect x="0" width="24" height="6">
              <animate
                attributeName="y"
                values="7;10.6"
                dur={CICLO}
                repeatCount="indefinite"
              />
            </rect>
          </clipPath>
          <clipPath id="loading-areia-base">
            <rect x="0" width="24" height="4">
              <animate
                attributeName="y"
                values="21;17.4"
                dur={CICLO}
                repeatCount="indefinite"
              />
            </rect>
          </clipPath>
        </defs>

        {/* areia que escoa do bulbo de cima */}
        <polygon
          points="9,7.2 15,7.2 12,10.6"
          fill="currentColor"
          stroke="none"
          clipPath="url(#loading-areia-topo)"
        />

        {/* filete de areia caindo */}
        <line
          x1="12"
          y1="11"
          x2="12"
          y2="21"
          strokeWidth="0.8"
          strokeDasharray="1 1.4"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="2.4;0"
            dur="0.4s"
            repeatCount="indefinite"
          />
        </line>

        {/* monte que cresce no bulbo de baixo */}
        <polygon
          points="8.6,21 15.4,21 12,17.4"
          fill="currentColor"
          stroke="none"
          clipPath="url(#loading-areia-base)"
        />
      </Hourglass>
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
