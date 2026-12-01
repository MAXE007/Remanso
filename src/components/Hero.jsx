import { useEffect, useState } from "react";

const FOTOS = ["/img/DSC_4858.JPG", "/img/DSC_4859.JPG", "/img/DSC_4860.JPG"];
const INTERVALO_MS = 5000;

export default function Hero() {
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActual((i) => (i + 1) % FOTOS.length);
    }, INTERVALO_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[calc(100dvh-5rem)] min-h-[420px] flex items-end overflow-hidden bg-noche">
      {FOTOS.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="Bajando el Atuel en gomón"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${i === actual ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-noche/85 via-noche/20 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto w-full px-6 pb-16 text-espuma">
        <p className="text-sm uppercase tracking-wide text-espuma/80 mb-3">Valle Grande · Río Atuel · San Rafael</p>
        <h1 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95]">
          Bajá el Atuel
          <br />
          en gomón.
        </h1>
        <p className="mt-6 text-lg max-w-md text-espuma/90">
          Salidas de rafting cada hora en Valle Grande. Reservá tu lugar y coordinamos todo por WhatsApp.
        </p>

        <div className="mt-8 flex gap-2">
          {FOTOS.map((src, i) => (
            <button
              key={src}
              onClick={() => setActual(i)}
              aria-label={`Ver foto ${i + 1}`}
              className={`h-1 rounded-full transition-all ${i === actual ? "w-8 bg-espuma" : "w-4 bg-espuma/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}