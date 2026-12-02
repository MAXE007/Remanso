import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import QuienesSomos from "../components/QuienesSomos";
import Galeria from "../components/Galeria";

export default function Home() {
  return (
    <>
      <Hero />
      <QuienesSomos />
      <Galeria />

      <section className="bg-noche text-espuma py-24 border-b border-espuma/10">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-display text-3xl md:text-5xl leading-tight">
            En rafting la podés pasar manso, pero con nosotros la pasás <span className="text-agua">ReManso</span>.
          </p>
          <Link to="/reservar" className="mt-10 inline-block bg-roca text-espuma px-8 py-4 rounded-sm font-medium hover:bg-roca/90 transition-colors">
            Reservar mi balsa
          </Link>
        </div>
      </section>
    </>
  );
}