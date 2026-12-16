/** Fundo neon roxo atrás da listagem. */
export function FundoNeon() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 h-0.5 w-[min(1100px,90%)] -translate-x-1/2 bg-linear-to-r from-transparent via-[#b794ff] to-transparent shadow-[0_0_18px_3px_rgba(141,91,245,.75),0_0_60px_12px_rgba(141,91,245,.35)]" />
      <div className="absolute -top-30 left-1/2 h-90 w-4/5 -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(141,91,245,.45),transparent)] blur-[30px]" />
      <div className="absolute top-[30%] -left-[12%] h-160 w-[55%] bg-[radial-gradient(closest-side,rgba(116,68,232,.3),transparent)] blur-[40px]" />
      <div className="absolute -right-[10%] -bottom-20 h-155 w-[55%] bg-[radial-gradient(closest-side,rgba(190,90,255,.24),transparent)] blur-[40px]" />
    </div>
  );
}
