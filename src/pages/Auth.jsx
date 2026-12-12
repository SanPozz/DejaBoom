import { useState } from "react"
import { useLocation } from "react-router-dom"

import AuthHero from "../components/login/AuthHero"
import AuthTabs from "../components/login/AuthTabs"
import FormLogIn from "../components/login/FormLogIn"
import FormRegister from "../components/register/FormRegister"

const HERO = {
  login: {
    eyebrow: "Tu comunidad gamer",
    title: <>Bienvenido de vuelta a <span className="text-primary">DejaBoom</span></>,
  },
  register: {
    eyebrow: "Crea tu perfil",
    title: <>Únete a <span className="text-primary">DejaBoom</span> y empieza a jugar en serio</>,
  },
}

// Login y registro conviven en esta página (/login y /register usan el mismo componente)
const Auth = () => {
  const { pathname } = useLocation()
  const mode = pathname === "/register" ? "register" : "login"

  // `shown` es el formulario en pantalla. Cuando la URL cambia, primero se anima la salida
  // del formulario actual y al terminar se muestra el nuevo con su animación de entrada.
  const [shown, setShown] = useState(mode)
  const leaving = shown !== mode

  // El registro está "a la derecha" del login: se desliza en esa dirección
  const animation = leaving
    ? (mode === "register" ? "auth-form-out-left" : "auth-form-out-right")
    : (shown === "register" ? "auth-form-in-right" : "auth-form-in-left")

  const handleAnimationEnd = (e) => {
    // Ignorar animaciones de elementos internos (mensajes de error, etc.)
    if (e.target !== e.currentTarget) return
    if (leaving) setShown(mode)
  }

  return (
    <main className="flex min-h-screen flex-col bg-background text-secondary lg:h-screen lg:flex-row lg:overflow-hidden">

      <AuthHero eyebrow={HERO[mode].eyebrow}>
        {HERO[mode].title}
      </AuthHero>

      <section className="auth-scroll flex-1 lg:h-full lg:overflow-y-auto">
        <div className="flex min-h-full items-center justify-center px-5 pb-12 pt-8 sm:px-6 lg:py-12 short:py-5">
          <div className="w-full max-w-[420px] short:max-w-[460px]">

            <AuthTabs active={mode} />

            <div key={shown + leaving} className={animation} onAnimationEnd={handleAnimationEnd}>
              {shown === "login" ? <FormLogIn /> : <FormRegister />}
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}

export default Auth
