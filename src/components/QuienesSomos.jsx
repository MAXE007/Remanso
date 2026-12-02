export default function QuienesSomos() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="font-display text-4xl text-roca mb-8">¿Quiénes somos?</h2>

      <div className="grid gap-10 md:grid-cols-5 items-center">
        <div className="md:col-span-2 space-y-4 text-lg md:text-xl text-texto/80 leading-relaxed">
          <p>
            Somos una empresa familiar nacida a orillas del Atuel, en Valle Grande. Compartimos con vos el lugar que conocemos y queremos, rodeado de montañas y agua cristalina.
          </p>
          <p>
            Lo que más nos importa es que lo pases genial: que te rías, te mojes y te animes a más. Nos ocupamos de cada detalle para que solo tengas que disfrutar.
          </p>
          <p>
            Queremos que te lleves el mejor recuerdo de Valle Grande, y que vuelvas con ganas de repetirlo.
          </p>
        </div>

        <img
          src="/img/DSC_4853.JPG"
          alt="El equipo de Remanso"
          className="md:col-span-3 w-full aspect-[3/2] object-cover rounded-sm"
        />
      </div>
    </section>
  );
}