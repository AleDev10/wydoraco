export default function About() {
  return (
    <section
      id="sobre"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">

        {/* CONTEÚDO */}
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Sobre nós
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950 md:text-5xl">
            Tecnologia que transforma ideias em possibilidades.
          </h2>

          <p className="mt-7 text-base leading-8 text-slate-600">
            A WYDORAÇO é uma empresa orientada para a tecnologia,
            inovação e desenvolvimento de competências técnicas.
            Procuramos aproximar pessoas do universo tecnológico
            através de produtos, soluções e formação prática.
          </p>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Acreditamos que o conhecimento e o acesso à tecnologia
            são ferramentas fundamentais para criar oportunidades,
            desenvolver projetos e construir o futuro.
          </p>

          {/* ÁREAS DE ATUAÇÃO */}
          <div className="mt-9 grid grid-cols-2 gap-4">

            <div className="rounded-2xl border border-slate-200 p-5">
              <span className="text-2xl">⌘</span>
              <h3 className="mt-3 font-bold text-slate-950">
                Tecnologia
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Produtos e soluções tecnológicas.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <span className="text-2xl">✦</span>
              <h3 className="mt-3 font-bold text-slate-950">
                Formação
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Conhecimento e aprendizagem prática.
              </p>
            </div>

          </div>
        </div>

        {/* IMAGEM */}
        <div className="relative">
          <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-3xl bg-blue-100" />

          <img
            src="/images/about-wydoraco.jpg"
            alt="Atividades e ambiente da WYDORAÇO"
            className="relative h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[520px]"
          />
        </div>

      </div>
    </section>
  )
}