import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import logo from "../../assets/dejaboompng.png";

const SLIDES = [
  { title: "Descubre tu próximo juego", body: "Recomendaciones según lo que ya jugaste y lo que juega tu gente." },
  { title: "Registra y reseña", body: "Lleva tu biblioteca, tus horas y tus opiniones en un solo lugar." },
  { title: "Conecta con jugadores", body: "Comparte experiencias, sigue a otros y arma tu grupo para la próxima partida." },
];

const SLIDE_MS = 4500;

// Panel izquierdo compartido por Login y Registro
const AuthHero = ({ eyebrow, children }) => {
  const [slide, setSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [autoplay]);

  const current = SLIDES[slide];

  return (
    <section className="relative flex flex-col justify-between gap-7 overflow-hidden border-b border-[#161C25] bg-background-secondary px-5 pb-8 pt-5 sm:gap-10 sm:px-10 sm:pb-10 sm:pt-6 lg:h-screen lg:w-1/2 lg:shrink-0 lg:border-b-0 lg:border-r lg:px-16 lg:py-10 short:gap-6 short:py-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{ backgroundImage: "radial-gradient(#1A222D 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div
        aria-hidden="true"
        className="auth-glow pointer-events-none absolute -left-[120px] top-[18%] h-[380px] w-[380px] rounded-full lg:h-[620px] lg:w-[620px]"
        style={{ background: "radial-gradient(circle, rgba(103,228,91,.22), rgba(103,228,91,0) 65%)" }}
      />

      <div className="relative flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <img src={logo} alt="DejaBoom" className="h-9 w-auto sm:h-12 lg:h-14 short:h-11" />
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#232B36] bg-background-secondary/60 px-3.5 text-sm font-medium text-[#C9D1DC] transition-colors duration-200 hover:border-[#3A4554] hover:bg-[#121821] sm:px-4"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="sm:hidden">Inicio</span>
          <span className="hidden sm:inline">Volver al inicio</span>
        </Link>
      </div>

      <div className="relative max-w-[520px] lg:py-12 short:py-0">
        <div key={eyebrow} className="auth-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.14em] text-primary sm:mb-4 sm:text-[13px]">{eyebrow}</p>
          <h1 className="text-balance text-[32px] font-bold leading-[1.08] tracking-tight text-secondary sm:text-[42px] lg:text-[clamp(40px,4.6vw,64px)] short:text-[clamp(36px,3.6vw,52px)]">
            {children}
          </h1>
        </div>

        <div className="mt-10 hidden md:block short:mt-7">
          <div className="min-h-[132px] rounded-[18px] border border-[#1C2430] bg-[#0E131A]/80 p-6 backdrop-blur-sm short:min-h-[112px] short:p-5" aria-live="polite">
            <div key={slide} className="auth-up">
              <div className="mb-2.5 flex items-center gap-2.5">
                <span className="text-[13px] font-semibold text-primary">0{slide + 1}</span>
                <span className="text-[19px] font-semibold text-secondary">{current.title}</span>
              </div>
              <p className="text-[15px] leading-relaxed text-[#9AA4B2]">{current.body}</p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Ver: ${s.title}`}
                onClick={() => {
                  setAutoplay(false);
                  setSlide(i);
                }}
                className="-my-[18px] cursor-pointer py-[18px]"
              >
                <span className={`block h-2 rounded-full transition-all duration-300 ${i === slide ? "w-7 bg-primary" : "w-2 bg-[#2A3440]"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="relative hidden text-[13px] text-[#6B7584] lg:block">© DejaBoom · Descubre, registra y comparte tus juegos</p>
    </section>
  );
};

export default AuthHero;
