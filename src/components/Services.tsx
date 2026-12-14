
const services = [
  {
    icon: 'monitor-cog',
    title: 'Assistência técnica',
    description:
      'Diagnóstico, manutenção e resolução de problemas em equipamentos informáticos.',
  },
  {
    icon: 'cpu',
    title: 'Eletrónica',
    description:
      'Apoio na montagem, utilização e desenvolvimento de projetos eletrónicos.',
  },
  {
    icon: 'network',
    title: 'Redes e sistemas',
    description:
      'Configuração, instalação e suporte de infraestruturas tecnológicas.',
  },
  {
    icon: 'code',
    title: 'Soluções tecnológicas',
    description:
      'Apoio técnico no desenvolvimento e implementação de projetos.',
  },
]

const WHATSAPP = 'https://wa.me/244936237701'

export default function Services() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* CABEÇALHO */}
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
            Os nossos serviços
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
            Soluções tecnológicas para os seus desafios.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400">
            Disponibilizamos apoio técnico e soluções orientadas
            para responder às necessidades tecnológicas dos nossos clientes.
          </p>
        </div>

        {/* SERVIÇOS */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-blue-500/10"
            >
              <span className="text-sm font-bold text-blue-400">
                0{index + 1}
              </span>

              <h3 className="mt-8 text-xl font-bold">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {service.description}
              </p>

              <div className="mt-8 h-1 w-10 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-20" />
            </article>
          ))}
        </div>

        {/* CHAMADA PARA AÇÃO */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:flex-row md:items-center md:p-10">
          <div>
            <h3 className="text-2xl font-bold">
              Precisa de uma solução técnica?
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Entre em contacto e apresente-nos a sua necessidade.
            </p>
          </div>

          <a
            href={`${WHATSAPP}?text=${encodeURIComponent('Olá! Gostaria de conhecer os serviços técnicos da WYDORAÇO.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-bold transition-all hover:bg-blue-500"
          >
            Solicitar atendimento
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  )
}
