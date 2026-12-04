import { useEffect, useState } from "react";

const FOTOS = ["/img/hero-1.JPG", "/img/hero-2.JPG", "/img/hero-3.JPG"];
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
    <section className="relative h-[calc(100dvh-5rem)] min-h-[420px] overflow-hidden bg-noche">
      {FOTOS.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="Rafting en el Río Atuel con Remanso"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${i === actual ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-noche/80 via-noche/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-noche/50 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-8 md:pt-10 text-espuma">
        <p className="text-xs md:text-sm uppercase tracking-wide text-espuma/80 mb-2">Valle Grande · Río Atuel · San Rafael</p>
        <h1 className="font-display text-3xl md:text-6xl font-semibold leading-[1.05]">
          Viví rafting con <span className="text-agua">ReManso</span>
        </h1>
        <p className="mt-3 text-sm md:text-lg max-w-xl text-espuma/90">
          Todo río tiene su ReManso, pero la aventura comienza cuando lo dejas atrás.
        </p>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {FOTOS.map((src, i) => (
          <button
            key={src}
            onClick={() => setActual(i)}
            aria-label={`Ver foto ${i + 1}`}
            className={`h-1 rounded-full transition-all ${i === actual ? "w-8 bg-espuma" : "w-4 bg-espuma/50"}`}
          />
        ))}
      </div>
    </section>
  );
}