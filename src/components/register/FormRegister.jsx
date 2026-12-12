import { Link, useNavigate } from "react-router-dom"

import { registerUser } from "../../services/auth.service";

import { useState } from "react";
import { Check, Eye, EyeOff } from "lucide-react";

import { useAuth } from "../../context/AuthContext.jsx";
import GoogleSignInButton from "../login/GoogleSignInButton";
import { getAuthErrorMessage } from "../login/authErrors";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const REQUIREMENTS = [
  { label: "8+ caracteres", test: (p) => p.length >= 8 },
  { label: "Una mayúscula", test: (p) => /[A-Z]/.test(p) },
  { label: "Un número", test: (p) => /[0-9]/.test(p) },
  { label: "Un símbolo", test: (p) => /[^A-Za-z0-9]/.test(p) },
];
const STRENGTH_COLORS = ["#3A4554", "#FF6B6B", "#FFB547", "#B5E853", "#67E45B"];
const STRENGTH_LABELS = ["Muy débil", "Débil", "Aceptable", "Fuerte", "Excelente"];

const labelClass = "mb-2 short:mb-1.5 block text-sm font-medium text-[#C9D1DC]";

const FieldError = ({ children }) => (
  <p role="alert" className="auth-up mt-2 short:mt-1.5 text-[13px] text-[#FF8A8E]">{children}</p>
);

const FormRegister = () => {
  const { register, loginWithGoogle } = useAuth();

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const checks = REQUIREMENTS.map((r) => r.test(password));
  const score = checks.filter(Boolean).length;

  const errors = {
    username: username.trim().length < 3 ? "Mínimo 3 caracteres." : "",
    email: !email ? "Ingresa tu email." : !EMAIL_RE.test(email) ? "Ese email no parece válido." : "",
    password: score < 3 ? "Usa una contraseña más segura (cumple al menos 3 requisitos)." : "",
    confirmPassword: !confirmPassword ? "Confirma tu contraseña." : confirmPassword !== password ? "Las contraseñas no coinciden." : "",
  };
  const showError = (field) => Boolean(touched[field] && errors[field]);
  const touch = (field) => () => setTouched((t) => ({ ...t, [field]: true }));

  const handlesubmit = async (e) => {

    e.preventDefault();
    setError("");

    if (Object.values(errors).some(Boolean)) {
      setTouched({ username: true, email: true, password: true, confirmPassword: true });
      return;
    }
    setLoading(true);
    try {
      const credential = await register(email, password);

      try {
        await registerUser({ username: username.trim() });
      } catch (error) {
        // El backend falló: se borra la cuenta de Firebase para poder reintentar con el mismo email
        await credential.user.delete();
        throw error;
      }

      navigate('/login');

    } catch (error) {
      console.error(error);
      setError(getAuthErrorMessage(error));
      setLoading(false);
    }
  }

  // Mismo flujo que en el login: si es un usuario nuevo se registra en el backend
  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);
    try {

      await loginWithGoogle();
      navigate('/home');

    } catch (error) {
      console.error(error);
      setError(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  const passwordType = showPassword ? "text" : "password";

  return (
    <div>
        <div className="mb-6 lg:mb-7 short:mb-4">
          <h2 className="mb-1.5 text-[26px] font-bold tracking-tight text-secondary sm:mb-2 sm:text-3xl short:mb-0 short:text-2xl">Crear cuenta</h2>
          <p className="text-[15px] text-[#9AA4B2] short:hidden">Menos de un minuto y ya estás dentro.</p>
        </div>

        <GoogleSignInButton onClick={handleGoogleSignIn} disabled={loading} />

        <div className="my-6 flex items-center gap-3.5 text-[13px] text-[#6B7584] short:my-4">
          <span aria-hidden="true" className="h-px flex-1 bg-[#1A212B]" />
          o con tu email
          <span aria-hidden="true" className="h-px flex-1 bg-[#1A212B]" />
        </div>

        <form onSubmit={handlesubmit} noValidate className="flex flex-col gap-4 lg:gap-[18px] short:gap-3">

          <div>
            <label htmlFor="username" className={labelClass}>Nombre de usuario</label>
            <input
              id="username"
              type="text"
              placeholder="ej. pixel_hunter"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={touch("username")}
              aria-invalid={showError("username")}
              className="auth-input"
            />
            {showError("username")
              ? <FieldError>{errors.username}</FieldError>
              : <p className="mt-2 text-[13px] text-[#8B95A5] short:hidden">Así te verán otros jugadores.</p>}
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>Email</label>
            <input
              id="email"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={touch("email")}
              aria-invalid={showError("email")}
              className="auth-input"
            />
            {showError("email") && <FieldError>{errors.email}</FieldError>}
          </div>

          {/* En notebooks contraseña y confirmación van lado a lado y el medidor abajo de ambas */}
          <div className="grid grid-cols-1 gap-4 lg:gap-[18px] short:grid-cols-2 short:gap-x-3 short:gap-y-2.5">

            <div className="order-1">
              <label htmlFor="password" className={labelClass}>Contraseña</label>
              <div className="relative">
                <input
                  id="password"
                  type={passwordType}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={touch("password")}
                  aria-invalid={showError("password")}
                  className="auth-input pr-[52px]!"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="absolute right-[3px] top-[3px] short:top-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-[#8B95A5] hover:text-secondary"
                >
                  {showPassword ? <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" /> : <Eye className="h-[18px] w-[18px]" aria-hidden="true" />}
                </button>
              </div>
              {showError("password") && <FieldError>{errors.password}</FieldError>}
            </div>

            {password.length > 0 && (
              <div className="auth-up order-2 -mt-1 short:order-3 short:col-span-2 short:mt-0">
                <div className="mb-2.5 flex items-center gap-3 short:mb-2">
                  <div className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden="true">
                    {[1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className="h-[5px] rounded-full transition-colors duration-300"
                        style={{ background: i <= score ? STRENGTH_COLORS[score] : "#1E2530" }}
                      />
                    ))}
                  </div>
                  <span className="w-[72px] text-right text-[13px] font-semibold" style={{ color: STRENGTH_COLORS[score] }}>
                    <span className="sr-only">Seguridad: </span>{STRENGTH_LABELS[score]}
                  </span>
                </div>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 short:grid-cols-4 short:gap-x-2">
                  {REQUIREMENTS.map((r, i) => (
                    <li key={r.label} className={`flex items-center gap-2 text-[13px] transition-colors short:gap-1.5 short:text-xs ${checks[i] ? "text-[#C9D1DC]" : "text-[#6B7584]"}`}>
                      <span className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors ${checks[i] ? "bg-primary" : "bg-[#232B36]"}`}>
                        <Check aria-hidden="true" strokeWidth={4} className="h-2.5 w-2.5 text-background" />
                      </span>
                      {r.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="order-3 short:order-2">
              <label htmlFor="confirmPassword" className={labelClass}>Confirmar contraseña</label>
              <input
                id="confirmPassword"
                type={passwordType}
                placeholder="Repite tu contraseña"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={touch("confirmPassword")}
                aria-invalid={showError("confirmPassword")}
                className="auth-input"
              />
              {showError("confirmPassword") && <FieldError>{errors.confirmPassword}</FieldError>}
            </div>
          </div>

          {error && (
            <p role="alert" className="auth-up rounded-xl border border-[#F2555A]/40 bg-[#F2555A]/10 px-4 py-3 text-sm text-[#FF8A8E] short:py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 flex min-h-[52px] short:min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-primary text-base font-bold text-[#06210A] transition-all duration-200 hover:bg-[#7CF070] hover:shadow-[0_8px_28px_rgba(103,228,91,.28)] active:scale-[.98] disabled:cursor-wait disabled:opacity-80"
          >
            {loading && <span aria-hidden="true" className="h-[18px] w-[18px] animate-spin rounded-full border-[2.5px] border-[#06210A]/25 border-t-[#06210A]" />}
            {loading ? "Creando tu cuenta…" : "Crear cuenta"}
          </button>
        </form>

        {/* En notebooks se oculta: las pestañas de arriba ya llevan al login */}
        <p className="mt-7 text-center text-sm text-[#8B95A5] short:hidden">
          ¿Ya tienes cuenta? <Link to="/login" replace className="font-semibold text-primary hover:text-[#8CF08C]">Inicia sesión</Link>
        </p>
    </div>
  )
}

export default FormRegister
