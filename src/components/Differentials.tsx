const differentials = [
  {
    number: '01',
    title: 'Conhecimento técnico',
    description:
      'Valorizamos o conhecimento e a aprendizagem como ferramentas para o desenvolvimento tecnológico.',
  },
  {
    number: '02',
    title: 'Soluções práticas',
    description:
      'Procuramos aproximar a tecnologia das necessidades e dos desafios dos nossos clientes.',
  },
  {
    number: '03',
    title: 'Diversidade tecnológica',
    description:
      'Reunimos produtos, componentes e serviços relacionados com diferentes áreas da tecnologia.',
  },
  {
    number: '04',
    title: 'Contacto direto',
    description:
      'Facilitamos a comunicação com os nossos clientes através de canais de atendimento acessíveis.',
  },
]

export default function Differentials() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-28">

      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* CABEÇALHO */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
            Porquê a WYDORAÇO?
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
            Mais do que tecnologia,
            <span className="text-blue-400"> criamos oportunidades.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400">
            A nossa abordagem procura aproximar pessoas,
            conhecimento e soluções tecnológicas.
          </p>

        </div>

        {/* DIFERENCIAIS */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {differentials.map((item) => (
            <article
              key={item.number}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-blue-500/10"
            >

              <span className="text-4xl font-black text-blue-400/70 transition-colors group-hover:text-blue-400">
                {item.number}
              </span>

              <h3 className="mt-8 text-xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {item.description}
              </p>

              <div className="mt-8 h-1 w-10 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-20" />

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}