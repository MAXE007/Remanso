import { useState } from "react";

const PREGUNTAS = [
  { pregunta: "¿Hay que saber nadar?", respuesta: "No es necesario saber nadar para participar en nuestras salidas de rafting." },
  { pregunta: "¿Qué llevo puesto?", respuesta: "Llevá ropa cómoda." },
  { pregunta: "¿Cuanto dura la actividad?", respuesta: "Aproximadamente 1:45 horas." },
  { pregunta: "¿Que dificultad tiene la actividad?", respuesta: "La actividad tiene un nivel de dificultad moderado ya que es un río de clase 2." },
  { pregunta: "¿Qué medios de pago aceptan?", respuesta: "Aceptamos efectivo y transferencias bancarias." },
  { pregunta: "¿Cuentan con estacionamiento para vehículos?", respuesta: "Sí, contamos con estacionamiento para vehículos." },
];

export default function Faq() {
  const [abierta, setAbierta] = useState(null);

  return (
    <section className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="font-display text-4xl text-roca mb-8">Preguntas frecuentes</h1>
      <div className="border-t border-roca/20">
        {PREGUNTAS.map((item, i) => {
          const estaAbierta = abierta === i;
          return (
            <div key={item.pregunta} className="border-b border-roca/20">
              <button onClick={() => setAbierta(estaAbierta ? null : i)} className="w-full flex items-center justify-between py-5 text-left" aria-expanded={estaAbierta}>
                <span className="font-medium">{item.pregunta}</span>
                <span className="text-roca text-xl leading-none">{estaAbierta ? "–" : "+"}</span>
              </button>
              {estaAbierta && <p className="pb-5 text-texto/75 max-w-md">{item.respuesta}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}