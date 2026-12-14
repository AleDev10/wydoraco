const trainings = [
  {
    title: 'Formação em Eletrónica',
    description:
      'Desenvolva conhecimentos sobre componentes eletrónicos, circuitos e aplicações práticas.',
    image: '/images/formacao-eletronica.jpg',
    category: 'ELETRÓNICA',
  },
  {
    title: 'Formação em Tecnologia',
    description:
      'Explore ferramentas e tecnologias através de experiências práticas de aprendizagem.',
    image: '/images/formacao-tecnologia.jpg',
    category: 'TECNOLOGIA',
  },
]

const WHATSAPP = 'https://wa.me/244936237701'

export default function Training() {
  return (
    <section
      id="formacoes"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* CABEÇALHO */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Formação e aprendizagem
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950 md:text-5xl">
            Transforme conhecimento em competências.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Aprenda, experimente e desenvolva competências
            tecnológicas através de experiências práticas.
          </p>

        </div>

        {/* FORMAÇÕES */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">

          {trainings.map((training) => (
            <article
              key={training.title}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="overflow-hidden bg-slate-100">
                <img
                  src={training.image}
                  alt={training.title}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-80"
                />
              </div>

              <div className="p-7">

                <span className="text-xs font-bold tracking-widest text-blue-600">
                  {training.category}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-slate-950">
                  {training.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {training.description}
                </p>

                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(`Olá! Gostaria de informações sobre ${training.title} na WYDORAÇO.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-3 font-bold text-blue-600 transition-colors hover:text-blue-800"
                >
                  Saber mais
                  <span>↗</span>
                </a>

              </div>

            </article>
          ))}

        </div>

        {/* CHAMADA FINAL */}
        <div className="mt-14 rounded-3xl bg-slate-950 px-7 py-10 text-center md:px-14">

          <h3 className="text-2xl font-bold text-white md:text-3xl">
            Quer aprender algo novo?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Entre em contacto para conhecer as formações
            disponíveis e encontrar a oportunidade certa.
          </p>

          <a
            href={`${WHATSAPP}?text=${encodeURIComponent('Olá! Gostaria de conhecer as formações disponíveis na WYDORAÇO.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-bold text-white transition-all hover:bg-blue-500"
          >
            Consultar formações
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  )
}