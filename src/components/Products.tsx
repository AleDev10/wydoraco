
const products = [
  {
    name: 'Kit Arduino e ESP32',
    description:
      'Plataformas e componentes para desenvolvimento de projetos eletrónicos e sistemas inteligentes.',
    image: '/images/arduino-esp32.jpg',
    message: 'Olá! Gostaria de informações sobre o Kit Arduino e ESP32.',
  },
  {
    name: 'Sensor HC-SR04',
    description:
      'Sensor ultrassónico utilizado em projetos de medição de distância e automação.',
    image: '/images/hc-sr04.jpg',
    message: 'Olá! Gostaria de informações sobre o sensor HC-SR04.',
  },
  {
    name: 'Capacitores',
    description:
      'Componentes eletrónicos utilizados em diferentes aplicações e circuitos.',
    image: '/images/capacitor.jpg',
    message: 'Olá! Gostaria de informações sobre capacitores.',
  },
]

const WHATSAPP = 'https://wa.me/244936237701'

export default function Products() {
  return (
    <section
      id="produtos"
      className="bg-slate-50 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* CABEÇALHO */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Os nossos produtos
          </span>

          <h2 className="mt-5 text-3xl font-black text-slate-950 md:text-5xl">
            Tudo para tirar as suas ideias do papel.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Explore equipamentos e componentes eletrónicos
            para os seus projetos, experiências e soluções tecnológicas.
          </p>

        </div>

        {/* PRODUTOS */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-900/10"
            >

              {/* IMAGEM */}
              <div className="overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-64 w-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* INFORMAÇÕES */}
              <div className="p-6">

                <h3 className="text-xl font-bold text-slate-950">
                  {product.name}
                </h3>

                <p className="mt-3 min-h-16 text-sm leading-7 text-slate-500">
                  {product.description}
                </p>

                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(product.message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 font-semibold text-blue-600 transition-colors hover:text-blue-800"
                >
                  Consultar produto
                  <span>↗</span>
                </a>

              </div>
            </article>
          ))}

        </div>

        {/* CHAMADA FINAL */}
        <div className="mt-14 text-center">

          <p className="mb-5 text-sm text-slate-500">
            Procura algum componente específico?
          </p>

          <a
            href={`${WHATSAPP}?text=${encodeURIComponent('Olá! Gostaria de conhecer os outros produtos disponíveis na WYDORAÇO.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition-all hover:-translate-y-1 hover:bg-blue-700"
          >
            Consulte outros produtos
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  )
}