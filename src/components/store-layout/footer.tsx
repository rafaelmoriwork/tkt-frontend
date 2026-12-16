import { Mail } from "lucide-react";
import { Logo } from "@/components/logo/logo";

/*
 * Footer da loja. Os links são só preenchimento visual por enquanto: nenhum
 * navega, por isso são <span> e não <a>.
 */

const colunas = [
  {
    titulo: "Explorar",
    links: ["Destaques", "Próximos eventos", "Shows por gênero"],
  },
  {
    titulo: "Ajuda",
    links: [
      "Como comprar",
      "Meus pedidos",
      "Trocas e reembolsos",
      "Fale conosco",
    ],
  },
  { titulo: "Sua conta", links: ["Entrar", "Criar conta"] },
];

function Instagram() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  );
}

function Youtube() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" />
    </svg>
  );
}

const sociais = [
  { nome: "Instagram", icone: <Instagram /> },
  { nome: "YouTube", icone: <Youtube /> },
  {
    nome: "Receber novidades por e-mail",
    icone: <Mail aria-hidden className="size-4.5" />,
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-[#2c2d36] bg-[#16171c]">
      <div
        aria-hidden
        className="absolute -top-px left-1/2 h-px w-[min(900px,80%)] -translate-x-1/2 bg-linear-to-r from-transparent via-[#b794ff] to-transparent shadow-[0_0_14px_2px_rgba(141,91,245,.6)]"
      />
      <div className="mx-auto flex max-w-[1248px] flex-col gap-10 px-[clamp(1.25rem,5vw,3rem)] pt-14 pb-7">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div className="flex max-w-[340px] flex-[1_1_260px] flex-col gap-4">
            <Logo className="h-10 w-fit" />
            <p className="text-[15px] leading-relaxed text-[#b4b4bc]">
              Ingressos para os shows que fazem barulho. Escolha, garanta seu
              lugar e só apareça.
            </p>
            <div className="mt-1 flex gap-2.5">
              {sociais.map((s) => (
                <span
                  key={s.nome}
                  role="img"
                  aria-label={s.nome}
                  className="flex size-11 items-center justify-center rounded-full border border-border bg-[#1f2027] text-[#e6e6ea]"
                >
                  {s.icone}
                </span>
              ))}
            </div>
          </div>

          <div className="grid flex-[2_1_480px] grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-8">
            {colunas.map((coluna) => (
              <div key={coluna.titulo} className="flex flex-col gap-2.5">
                <h3 className="text-xs font-bold tracking-[.12em] text-[#c4a8ff] uppercase">
                  {coluna.titulo}
                </h3>
                <ul className="flex flex-col gap-0.5">
                  {coluna.links.map((link) => (
                    <li
                      key={link}
                      className="flex min-h-8 items-center text-sm text-[#b4b4bc]"
                    >
                      {link}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#2c2d36] pt-6 text-[13px] text-[#9a9aa3]">
          <span>
            © {new Date().getFullYear()} TkT. Todos os direitos reservados.
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Termos de uso</span>
            <span>Privacidade</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
