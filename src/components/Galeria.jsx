import { useRef } from "react";

const FOTOS = [
  "/img/DSC_4857.JPG",
  "/img/DSC_4865.JPG",
  "/img/DSC_4870.JPG",
  "/img/DSC_4876.JPG",
  "/img/DSC_4880.JPG",
  "/img/DSC_4881.JPG",
  "/img/DSC_4883.JPG",
  "/img/DSC_4885.JPG",
  "/img/DSC_4886.JPG",
  "/img/DSC_4887.JPG",
  "/img/DSC_4889.JPG",
  "/img/DSC_4892.JPG",
];

export default function Galeria() {
  const pista = useRef(null);

  const mover = (direccion) => {
    const el = pista.current;
    el.scrollBy({ left: direccion * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="bg-rio text-espuma py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="font-display text-4xl mb-3">Así se vive el Atuel</h2>
        <p className="text-espuma/80 text-lg mb-10 max-w-md">Algunos momentos de quienes ya bajaron con nosotros.</p>

        <div className="relative">
          <div ref={pista} className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth">
            {FOTOS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Rafting en Valle Grande ${i + 1}`}
                loading="lazy"
                className="snap-center shrink-0 w-[85%] md:w-[calc(50%-0.5rem)] aspect-[3/2] object-cover rounded-sm"
              />
            ))}
          </div>

          <button
            onClick={() => mover(-1)}
            aria-label="Foto anterior"
            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full bg-espuma/90 text-noche hover:bg-espuma transition-colors"
          >
            ‹
          </button>
          <button
            onClick={() => mover(1)}
            aria-label="Foto siguiente"
            className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full bg-espuma/90 text-noche hover:bg-espuma transition-colors"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}