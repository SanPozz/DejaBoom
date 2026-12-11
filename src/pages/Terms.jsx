import { Link } from "react-router-dom"

import LegalLayout from "../components/legal/LegalLayout"
import { CONTACT_EMAIL } from "../consts/legal"

const SECTIONS = [
  {
    id: "aceptacion",
    title: "Aceptación de los términos",
    content: (
      <>
        <p>
          Estos Términos y Condiciones regulan el uso de DejaBoom, una plataforma para descubrir videojuegos,
          registrar los que jugaste, escribir reseñas, armar listas y conectar con otros jugadores.
        </p>
        <p>
          Al crear una cuenta o usar la plataforma aceptas estos términos. Si no estás de acuerdo con alguno de
          ellos, no uses DejaBoom.
        </p>
      </>
    ),
  },
  {
    id: "cuenta",
    title: "Tu cuenta",
    content: (
      <>
        <p>Para usar la mayoría de las funciones necesitas una cuenta. Puedes registrarte con email y contraseña o con tu cuenta de Google.</p>
        <ul>
          <li>Debes tener al menos 13 años. Si eres menor de edad, necesitas la autorización de tu madre, padre o tutor.</li>
          <li>La información que nos das al registrarte tiene que ser verdadera y mantenerse actualizada.</li>
          <li>Eres responsable de cuidar tu contraseña y de toda la actividad que ocurra en tu cuenta.</li>
          <li>Tu nombre de usuario no puede hacerse pasar por otra persona ni ser ofensivo.</li>
        </ul>
      </>
    ),
  },
  {
    id: "contenido",
    title: "El contenido que publicas",
    content: (
      <>
        <p>
          Las reseñas, puntuaciones, comentarios, listas y demás contenido que publiques siguen siendo tuyos. Al
          publicarlos nos das permiso, gratuito y no exclusivo, para mostrarlos dentro de DejaBoom mientras estén
          publicados.
        </p>
        <p>
          Eres responsable de lo que publicas. Tus reseñas y comentarios son públicos y otros usuarios pueden
          verlos, darles me gusta y responderlos.
        </p>
      </>
    ),
  },
  {
    id: "conducta",
    title: "Normas de la comunidad",
    content: (
      <>
        <p>Queremos que DejaBoom sea un buen lugar para hablar de juegos. Por eso no está permitido:</p>
        <ul>
          <li>Publicar contenido ofensivo, discriminatorio, violento o que acose a otras personas.</li>
          <li>Revelar spoilers importantes sin avisarlo antes.</li>
          <li>Hacer spam, publicidad no solicitada o publicar enlaces maliciosos.</li>
          <li>Publicar contenido que infrinja derechos de autor o de terceros.</li>
          <li>Crear cuentas falsas o manipular puntuaciones, me gusta o reseñas.</li>
          <li>Intentar acceder a cuentas ajenas o afectar el funcionamiento de la plataforma.</li>
        </ul>
      </>
    ),
  },
  {
    id: "moderacion",
    title: "Reportes y moderación",
    content: (
      <>
        <p>
          Puedes reportar el contenido que creas que no cumple estas normas. Revisamos los reportes y podemos
          ocultar o eliminar contenido, y suspender o cerrar cuentas que incumplan estos términos, incluso sin
          aviso previo cuando el caso lo amerite.
        </p>
      </>
    ),
  },
  {
    id: "propiedad",
    title: "Propiedad intelectual",
    content: (
      <>
        <p>
          El nombre DejaBoom, su logo, diseño y código pertenecen a sus creadores. La información de los juegos
          (títulos, portadas, descripciones y datos relacionados) proviene de fuentes externas como IGDB, y los
          nombres, marcas e imágenes de cada juego pertenecen a sus respectivos dueños.
        </p>
      </>
    ),
  },
  {
    id: "privacidad",
    title: "Privacidad y datos",
    content: (
      <>
        <p>
          Para que la plataforma funcione guardamos los datos de tu cuenta y la actividad que generas en ella.
          Cómo los usamos y protegemos se explica en la <Link to="/privacidad">Política de privacidad</Link>, y
          qué guardamos en tu navegador, en la <Link to="/cookies">Política de cookies</Link>.
        </p>
      </>
    ),
  },
  {
    id: "responsabilidad",
    title: "Disponibilidad y responsabilidad",
    content: (
      <>
        <p>
          Hacemos lo posible para que DejaBoom funcione bien, pero el servicio se ofrece “tal como está”: puede
          tener interrupciones, errores o cambios. No somos responsables por las opiniones que publican los
          usuarios ni por la exactitud de la información de los juegos obtenida de fuentes externas.
        </p>
      </>
    ),
  },
  {
    id: "baja",
    title: "Baja de la cuenta",
    content: (
      <>
        <p>
          Puedes dejar de usar DejaBoom cuando quieras y pedir que eliminemos tu cuenta escribiéndonos a{" "}
          {CONTACT_EMAIL}.
        </p>
      </>
    ),
  },
  {
    id: "cambios",
    title: "Cambios en estos términos",
    content: (
      <>
        <p>
          Podemos actualizar estos términos. Cuando lo hagamos cambiaremos la fecha de “Última actualización” de
          esta página. Si sigues usando DejaBoom después de un cambio, se entiende que aceptas la nueva versión.
        </p>
      </>
    ),
  },
  {
    id: "ley",
    title: "Ley aplicable",
    content: (
      <>
        <p>Estos términos se rigen por las leyes de la República Argentina.</p>
      </>
    ),
  },
  {
    id: "contacto",
    title: "Contacto",
    content: (
      <>
        <p>Si tienes dudas sobre estos términos, escríbenos a {CONTACT_EMAIL}.</p>
      </>
    ),
  },
]

const Terms = () => (
  <LegalLayout title="Términos y condiciones" lastUpdated="2 de diciembre de 2026" sections={SECTIONS} />
)

export default Terms
