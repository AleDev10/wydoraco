
export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* LOGÓTIPO */}
        <a
          href="#inicio"
          aria-label="WYDORAÇO - Início"
          className="text-2xl font-black tracking-tight text-slate-950"
        >
          WYDORAÇO<span className="text-blue-600">.</span>
        </a>

        {/* AÇÃO PRINCIPAL */}
        <a
          href="https://wa.me/244936237701"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20"
        >
          Fale connosco
          <span aria-hidden="true">↗</span>
        </a>

      </div>
    </header>
  )
}
