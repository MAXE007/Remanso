import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/como-llegar", label: "Cómo llegar" },
  { to: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-noche text-espuma border-b border-espuma/10">
      <div className="relative flex items-center h-20">
        <Link to="/" className="relative z-10 shrink-0 self-start mt-3 md:mt-2 pl-6 pr-4" onClick={() => setAbierto(false)}>
          <img src="/img/logo.png" alt="Remanso Rafting" className="h-14 w-14 md:h-24 md:w-24 rounded-full object-contain ring-4 ring-noche shadow-xl" />
        </Link>

        <div className="hidden md:flex flex-1 items-center justify-center gap-10 text-sm tracking-wide uppercase">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `py-1 border-b-2 transition-colors ${isActive ? "text-agua border-agua" : "border-transparent hover:text-agua"}`}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center pr-10">
          <Link to="/reservar" className="bg-roca text-espuma px-6 py-2.5 rounded-sm font-medium hover:bg-roca/90 transition-colors">Reservar</Link>
        </div>

        <button className="md:hidden ml-auto mr-6" onClick={() => setAbierto((v) => !v)} aria-label="Abrir menú" aria-expanded={abierto}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {abierto ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {abierto && (
        <div className="md:hidden border-t border-espuma/10 px-6 pb-6 pt-2">
          <div className="divide-y divide-espuma/10 uppercase text-sm tracking-wide">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={() => setAbierto(false)} className={({ isActive }) => `block py-4 ${isActive ? "text-agua" : "hover:text-agua"}`}>
                {link.label}
              </NavLink>
            ))}
          </div>
          <Link to="/reservar" onClick={() => setAbierto(false)} className="mt-4 block bg-roca text-espuma px-5 py-3 rounded-sm font-medium text-center">Reservar</Link>
        </div>
      )}
    </nav>
  );
}