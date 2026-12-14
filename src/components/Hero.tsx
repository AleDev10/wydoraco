export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-slate-950 pt-32 pb-20 text-white md:pt-40 md:pb-28"
    >
      {/* EFEITOS DE FUNDO */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">

        {/* CONTEÚDO */}
        <div>
          <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-widest text-blue-300">
            TECNOLOGIA · FORMAÇÃO · INOVAÇÃO
          </span>

          <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Levamos você ao
            <span className="block text-blue-400">
              próximo nível.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
            Descubra soluções tecnológicas, componentes eletrónicos
            e formações práticas para transformar as suas ideias
            em realidade.
          </p>

          <a
            href="https://wa.me/244936237701"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-bold text-white transition-all hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/20"
          >
            Fale connosco pelo WhatsApp
            <span>↗</span>
          </a>

          <p className="mt-5 text-sm text-slate-400">
            Estamos disponíveis para ajudar a concretizar os seus projetos.
          </p>
        </div>

        {/* IMAGEM */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-blue-600/20 blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <img
              src="/images/hero-wydoraco.jpg"
              alt="Tecnologia e componentes eletrónicos WYDORAÇO"
              className="h-[320px] w-full object-cover md:h-[480px]"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
