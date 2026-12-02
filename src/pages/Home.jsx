import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import QuienesSomos from "../components/QuienesSomos";

export default function Home() {
  return (
    <>
      <Hero />
      <QuienesSomos />

      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="grid grid-cols-3 gap-3">
          <img src="img/DSC_4876.JPG" alt="Rafting en Valle Grande" className="aspect-[3/4] object-cover rounded-sm" />
          <img src="img/DSC_4885.JPG" alt="Rafting en Valle Grande" className="aspect-[3/4] object-cover rounded-sm mt-6" />
          <img src="img/DSC_4870.JPG" alt="Rafting en Valle Grande" className="aspect-[3/4] object-cover rounded-sm" />
        </div>
        {/* Cuando lleguen las fotos: <img src="/img/gomon-1.jpg" alt="Bajando el Atuel en gomón" className="aspect-[3/4] object-cover rounded-sm" /> */}
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-20 text-center">
        <Link to="/reservar" className="inline-block bg-roca text-espuma px-8 py-4 rounded-sm font-medium hover:bg-roca/90 transition-colors">
          Reservar mi balsa
        </Link>
      </section>
    </>
  );
}