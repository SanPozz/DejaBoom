import { Link } from "react-router-dom"

import LegalLayout from "../components/legal/LegalLayout"
import { CONTACT_EMAIL } from "../consts/legal"

const SECTIONS = [
  {
    id: "introduccion",
    title: "Introducción",
    content: (
      <>
        <p>
          En esta política te contamos qué datos personales recopila DejaBoom, para qué los usamos, con quién los
          compartimos y qué derechos tienes sobre ellos. Aplica a todo el uso de la plataforma, junto con los{" "}
          <Link to="/terminos">Términos y condiciones</Link>.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    title: "Qué datos recopilamos",
    content: (
      <>
        <p><strong className="text-secondary">Datos de tu cuenta</strong></p>
        <ul>
          <li>Email y nombre de usuario.</li>
          <li>Si entras con Google: el nombre y el email asociados a tu cuenta de Google.</li>
          <li>Tu contraseña no la guardamos nosotros: la gestiona Firebase Authentication de forma cifrada.</li>
        </ul>
        <p><strong className="text-secondary">Datos de tu perfil y actividad</strong></p>
        <ul>
          <li>La biografía y demás información que agregues a tu perfil.</li>
          <li>Tus reseñas, puntuaciones, comentarios, me gusta, listas y juegos favoritos.</li>
          <li>Las notificaciones relacionadas con tu actividad (por ejemplo, cuando alguien comenta tu reseña).</li>
        </ul>
        <p><strong className="text-secondary">Datos técnicos</strong></p>
        <ul>
          <li>Datos básicos que envía tu navegador al usar el sitio, como la dirección IP, necesarios para que el servicio funcione y sea seguro.</li>
        </ul>
      </>
    ),
  },
  {
    id: "uso",
    title: "Para qué los usamos",
    content: (
      <>
        <ul>
          <li>Crear y mantener tu cuenta, y permitirte iniciar sesión.</li>
          <li>Mostrar tu perfil y el contenido que publicas a otros usuarios.</li>
          <li>Enviarte notificaciones dentro de la plataforma sobre tu actividad.</li>
          <li>Moderar el contenido y mantener la comunidad segura.</li>
          <li>Mejorar y corregir errores de la plataforma.</li>
        </ul>
        <p>No usamos tus datos para publicidad y no los vendemos a terceros.</p>
      </>
    ),
  },
  {
    id: "publico",
    title: "Qué información es pública",
    content: (
      <>
        <p>
          Tu nombre de usuario, tu perfil, tus reseñas, comentarios, listas públicas y juegos favoritos pueden
          verlos otros usuarios de DejaBoom. Tu email no se muestra públicamente.
        </p>
      </>
    ),
  },
  {
    id: "terceros",
    title: "Servicios de terceros",
    content: (
      <>
        <p>Para funcionar, DejaBoom usa algunos servicios externos:</p>
        <ul>
          <li><strong className="text-secondary">Firebase (Google):</strong> autenticación de usuarios e inicio de sesión con Google.</li>
          <li><strong className="text-secondary">IGDB:</strong> información y portadas de los juegos. Al cargar las imágenes, tu navegador se conecta a sus servidores.</li>
        </ul>
        <p>Estos servicios tienen sus propias políticas de privacidad.</p>
      </>
    ),
  },
  {
    id: "conservacion",
    title: "Cuánto tiempo los guardamos",
    content: (
      <>
        <p>
          Guardamos tus datos mientras tu cuenta esté activa. Si pides eliminarla, borramos tus datos personales,
          salvo los que debamos conservar por obligación legal.
        </p>
      </>
    ),
  },
  {
    id: "seguridad",
    title: "Seguridad",
    content: (
      <>
        <p>
          Tomamos medidas razonables para proteger tus datos, como conexiones cifradas y el uso de servicios de
          autenticación seguros. Aun así, ningún sistema es completamente infalible.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "Tus derechos",
    content: (
      <>
        <p>
          De acuerdo con la Ley N.º 25.326 de Protección de Datos Personales de la República Argentina, puedes
          pedir en cualquier momento:
        </p>
        <ul>
          <li>Acceder a los datos personales que tenemos sobre ti.</li>
          <li>Corregirlos o actualizarlos.</li>
          <li>Eliminarlos, junto con tu cuenta.</li>
        </ul>
        <p>
          Para hacerlo, escríbenos a {CONTACT_EMAIL}. La Agencia de Acceso a la Información Pública, como órgano de
          control de la Ley 25.326, atiende las denuncias y reclamos sobre el incumplimiento de las normas de
          protección de datos personales.
        </p>
      </>
    ),
  },
  {
    id: "menores",
    title: "Menores de edad",
    content: (
      <>
        <p>
          DejaBoom no está pensado para menores de 13 años. Si eres madre, padre o tutor y crees que un menor nos
          dio sus datos sin autorización, escríbenos y los eliminaremos.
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
          Podemos actualizar esta política. Cuando lo hagamos cambiaremos la fecha de “Última actualización” de
          esta página.
        </p>
      </>
    ),
  },
  {
    id: "contacto",
    title: "Contacto",
    content: (
      <>
        <p>Si tienes dudas sobre cómo tratamos tus datos, escríbenos a {CONTACT_EMAIL}.</p>
      </>
    ),
  },
]

const Privacy = () => (
  <LegalLayout title="Política de privacidad" lastUpdated="2 de diciembre de 2026" sections={SECTIONS} />
)

export default Privacy
