import { Link } from "react-router-dom";

// Selector Iniciar sesión y Crear cuenta
const AuthTabs = ({ active }) => {
  const tab = (to, label, isActive) => (
    <Link
      to={to}
      replace
      aria-current={isActive ? "page" : undefined}
      className={`relative z-10 flex min-h-11 items-center justify-center rounded-[10px] text-[15px] font-semibold transition-colors duration-200 ${
        isActive ? "text-white" : "text-[#7D8796] hover:text-[#C9D1DC]"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav aria-label="Acceso" className="relative mb-7 grid grid-cols-2 rounded-[14px] border border-[#1A212B] bg-background-secondary p-1 lg:mb-9 short:mb-5">
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[10px] bg-[#18202A] shadow-[inset_0_1px_0_rgba(255,255,255,.04),0_4px_14px_rgba(0,0,0,.35)] transition-transform duration-[350ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
          active === "register" ? "translate-x-full" : "translate-x-0"
        }`}
      />
      {tab("/login", "Iniciar sesión", active === "login")}
      {tab("/register", "Crear cuenta", active === "register")}
    </nav>
  );
};

export default AuthTabs;
