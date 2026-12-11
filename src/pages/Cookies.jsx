import { Link } from "react-router-dom"

import LegalLayout from "../components/legal/LegalLayout"
import { CONTACT_EMAIL } from "../consts/legal"

const SECTIONS = [
  {
    id: "que-son",
    title: "Qué son las cookies",
    content: (
      <>
        <p>
          Las cookies son pequeños archivos que un sitio web guarda en tu navegador. Hay otras tecnologías
          parecidas, como el almacenamiento local del navegador (localStorage o IndexedDB), que cumplen la misma
          función. En esta política las llamamos a todas “cookies”.
        </p>
      </>
    ),
  },
  {
    id: "cuales-usamos",
    title: "Qué cookies usamos",
    content: (
      <>
        <p>
          DejaBoom solo usa cookies <strong className="text-secondary">esenciales</strong>, es decir, las necesarias
          para que la plataforma funcione:
        </p>
        <ul>
          <li>
            <strong className="text-secondary">Sesión de usuario:</strong> Firebase Authentication guarda en tu
            navegador la información de tu sesión para que no tengas que iniciar sesión cada vez que entras.
          </li>
        </ul>
        <p>
          <strong className="text-secondary">No usamos</strong> cookies de publicidad ni de seguimiento, ni
          herramientas de analítica que registren tu comportamiento.
        </p>
      </>
    ),
  },
  {
    id: "terceros",
    title: "Cookies de terceros",
    content: (
      <>
        <p>Algunos servicios externos que usamos pueden guardar sus propias cookies:</p>
        <ul>
          <li>
            <strong className="text-secondary">Google:</strong> si eliges “Continuar con Google”, Google puede usar
            sus cookies durante el inicio de sesión, según su propia política.
          </li>
          <li>
            <strong className="text-secondary">IGDB:</strong> las portadas de los juegos se cargan desde sus
            servidores.
          </li>
        </ul>
        <p>No controlamos esas cookies; te recomendamos revisar las políticas de cada servicio.</p>
      </>
    ),
  },
  {
    id: "gestionar",
    title: "Cómo gestionarlas",
    content: (
      <>
        <p>
          Puedes ver y borrar las cookies y los datos de sitios desde la configuración de tu navegador. Ten en
          cuenta que, como las cookies que usamos son esenciales, si las bloqueas o borras se cerrará tu sesión y
          algunas funciones pueden dejar de funcionar.
        </p>
      </>
    ),
  },
  {
    id: "mas-info",
    title: "Más información",
    content: (
      <>
        <p>
          Para saber cómo tratamos tus datos personales, revisa la{" "}
          <Link to="/privacidad">Política de privacidad</Link>.
        </p>
      </>
    ),
  },
  {
    id: "cambios",
    title: "Cambios en esta política",
    content: (
      <>
        <p>
          Si empezamos a usar otras cookies (por ejemplo, de analítica), actualizaremos esta política y la fecha de
          “Última actualización”.
        </p>
      </>
    ),
  },
  {
    id: "contacto",
    title: "Contacto",
    content: (
      <>
        <p>Si tienes dudas sobre el uso de cookies, escríbenos a {CONTACT_EMAIL}.</p>
      </>
    ),
  },
]

const Cookies = () => (
  <LegalLayout title="Política de cookies" lastUpdated="2 de diciembre de 2026" sections={SECTIONS} />
)

export default Cookies
