import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

import NavBar from "../landing/NavBar"
import Footer from "../landing/Footer"
import { LEGAL_PAGES } from "../../consts/legal"

// Layout común de las páginas legales: título, índice lateral y secciones numeradas.
// `sections`: [{ id, title, content }]
const LegalLayout = ({ title, lastUpdated, sections }) => {
  const { pathname } = useLocation()

  // Al venir desde el footer la página quedaría scrolleada abajo: arrancar desde arriba
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <NavBar />

      <main className="bg-background px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">

          <header className="mb-10 lg:col-span-2 lg:mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.14em] text-primary sm:text-[13px]">Legal</p>
            <h1 className="text-3xl font-bold tracking-tight text-secondary sm:text-5xl">{title}</h1>
            <p className="mt-4 text-sm text-tertiary">Última actualización: {lastUpdated}</p>
          </header>

          <aside className="mb-10 lg:mb-0">
            <div className="flex flex-col gap-4 lg:sticky lg:top-28">
              <nav aria-label="Índice" className="rounded-2xl border border-[#1C2430] bg-background-secondary p-5">
                <p className="mb-3 text-sm font-semibold text-secondary">En esta página</p>
                <ol className="flex flex-col gap-2 text-sm">
                  {sections.map((section, i) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="flex gap-2 text-tertiary transition-colors duration-200 hover:text-primary">
                        <span className="w-5 shrink-0 text-tertiary/60">{i + 1}.</span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <nav aria-label="Documentos legales" className="rounded-2xl border border-[#1C2430] bg-background-secondary p-5">
                <p className="mb-3 text-sm font-semibold text-secondary">Documentos legales</p>
                <ul className="flex flex-col gap-2 text-sm">
                  {LEGAL_PAGES.map((page) => (
                    <li key={page.to}>
                      <Link
                        to={page.to}
                        aria-current={pathname === page.to ? "page" : undefined}
                        className={`transition-colors duration-200 ${pathname === page.to ? "font-semibold text-primary" : "text-tertiary hover:text-primary"}`}
                      >
                        {page.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <article className="max-w-3xl">
            {sections.map((section, i) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-[#161C25] py-8 first:pt-0 last:border-b-0">
                <h2 className="mb-4 flex gap-3 text-xl font-bold text-secondary sm:text-2xl">
                  <span className="text-primary">{String(i + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                <div className="flex flex-col gap-4 text-[15px] leading-relaxed text-[#C9D1DC] [&_a]:font-semibold [&_a]:text-primary [&_a:hover]:underline [&_li]:pl-1 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_ul]:marker:text-primary">
                  {section.content}
                </div>
              </section>
            ))}

            <div className="mt-6 rounded-2xl border border-[#1C2430] bg-background-secondary p-6 text-sm text-tertiary">
              ¿Todavía no tienes cuenta?{" "}
              <Link to="/register" className="font-semibold text-primary hover:underline">Únete a DejaBoom</Link>
            </div>
          </article>

        </div>
      </main>

      <Footer />
    </>
  )
}

export default LegalLayout
