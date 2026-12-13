
import { useState } from 'react'

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Formações', href: '#formacoes' },
  { label: 'Contactos', href: '#contactos' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* LOGÓTIPO */}
        <a href="#inicio" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight text-slate-950">
            WYDORAÇO<span className="text-blue-600">.</span>
          </span>
        </a>

        {/* NAVEGAÇÃO DESKTOP */}
        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CONTACTO DESKTOP */}
        <a
          href="https://wa.me/244936237701"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 lg:inline-flex"
        >
          Fale connosco
        </a>

        {/* BOTÃO MOBILE */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-900 lg:hidden"
        >
          <span className="text-2xl">
            {menuOpen ? '×' : '☰'}
          </span>
        </button>
      </nav>

      {/* MENU MOBILE */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-lg lg:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-slate-700 transition-colors hover:text-blue-600"
              >
                {item.label}
              </a>
            ))}

            <a
              href="https://wa.me/244936237701"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
            >
              Fale connosco
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
