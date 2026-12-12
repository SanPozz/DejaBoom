import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import GoogleSignInButton from "./GoogleSignInButton";
import { getAuthErrorMessage } from "./authErrors";


const FormLogIn = () => {

  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Completa tu email y contraseña.");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);

      navigate('/home');

    } catch (error) {
      console.error(error);
      setError(getAuthErrorMessage(error));
      setLoading(false);
    }
  }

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

  return (
    <div>
        <div className="mb-6 lg:mb-7 short:mb-5">
          <h2 className="mb-1.5 text-[26px] font-bold tracking-tight text-secondary sm:mb-2 sm:text-3xl short:text-[26px]">Iniciar sesión</h2>
          <p className="text-[15px] text-[#9AA4B2]">Continúa justo donde dejaste tu partida.</p>
        </div>

        <GoogleSignInButton onClick={handleGoogleSignIn} disabled={loading} />

        <div className="my-6 short:my-5 flex items-center gap-3.5 text-[13px] text-[#6B7584]">
          <span aria-hidden="true" className="h-px flex-1 bg-[#1A212B]" />
          o con tu email
          <span aria-hidden="true" className="h-px flex-1 bg-[#1A212B]" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 lg:gap-[18px] short:gap-4">

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#C9D1DC]">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="auth-input"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#C9D1DC]">
              Contraseña
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
          </div>

          {error && (
            <p role="alert" className="auth-up rounded-xl border border-[#F2555A]/40 bg-[#F2555A]/10 px-4 py-3 text-sm text-[#FF8A8E]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 flex min-h-[52px] short:min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-primary text-base font-bold text-[#06210A] transition-all duration-200 hover:bg-[#7CF070] hover:shadow-[0_8px_28px_rgba(103,228,91,.28)] active:scale-[.98] disabled:cursor-wait disabled:opacity-80"
          >
            {loading && <span aria-hidden="true" className="h-[18px] w-[18px] animate-spin rounded-full border-[2.5px] border-[#06210A]/25 border-t-[#06210A]" />}
            {loading ? "Entrando…" : "Iniciar sesión"}
          </button>
        </form>

        <p className="mt-7 short:mt-5 text-center text-sm text-[#8B95A5]">
          ¿Primera vez aquí? <Link to="/register" replace className="font-semibold text-primary hover:text-[#8CF08C]">Crea tu cuenta</Link>
        </p>
    </div>
  )
}

export default FormLogIn
