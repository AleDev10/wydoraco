const locations = [
  {
    number: '01',
    name: 'Loja de Viana',
    address:
      'Rua Direita das Bombas dos Mutilados, perto do IMPTEL.',
    schedule: 'Segunda-feira a sábado',
    hours: '08h00 às 20h00',
    status: 'Domingo: Encerrado',
  },
  {
    number: '02',
    name: 'Loja do Golf 1',
    address: 'Sentido Avó Cumbi.',
    schedule: 'Segunda-feira a sábado',
    hours: '08h00 às 20h00',
    status: 'Domingo: Encerrado',
  },
]

export default function Locations() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-28">

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* CABEÇALHO */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
            Onde estamos
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
            Encontre a WYDORAÇO
            <span className="text-blue-400"> perto de si.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400">
            Estamos presentes em diferentes localizações
            para facilitar o acesso aos nossos produtos
            e serviços tecnológicos.
          </p>

        </div>

        {/* LOCALIZAÇÕES */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">

          {locations.map((item) => (
            <article
              key={item.number}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-blue-500/10 md:p-9"
            >

              <div className="flex items-center justify-between">

                <span className="text-4xl font-black text-blue-400/70 transition-colors group-hover:text-blue-400">
                  {item.number}
                </span>

                <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold text-blue-400">
                  Loja física
                </span>

              </div>

              <h3 className="mt-8 text-2xl font-bold">
                {item.name}
              </h3>

              {/* ENDEREÇO */}
              <div className="mt-6 flex gap-4">

                <span className="mt-1 text-blue-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Endereço
                  </span>

                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {item.address}
                  </p>
                </div>

              </div>

              {/* HORÁRIO */}
              <div className="mt-6 flex gap-4">

                <span className="mt-1 text-blue-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Horário de funcionamento
                  </span>

                  <p className="mt-2 text-sm text-slate-300">
                    {item.schedule}
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    {item.hours}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {item.status}
                  </p>
                </div>

              </div>

              <div className="mt-8 h-px w-full bg-white/10" />

              {/* CONTACTO */}
              <div className="mt-6 flex items-center justify-between gap-3">

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Contacto
                  </span>

                  <p className="mt-2 text-sm font-bold text-white">
                    +244 936 237 701
                  </p>
                </div>

                <a
                  href="https://wa.me/244936237701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-500"
                >
                  Contactar
                </a>

              </div>

              <div className="mt-8 h-1 w-10 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-20" />

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}