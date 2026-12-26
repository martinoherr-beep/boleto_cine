import React, { useState } from "react";
import confetti from "canvas-confetti";

const NOMBRE_HIJA = "Mayisa"; // 👈 Cambia esto por el nombre de tu hija
const NOMBRE_ESPOSA = "Amorcito"; // 👈 Cambia esto por el nombre de tu esposa
const MI_WHATSAPP = "526278897648"; // 👈 Tu número (52 + 10 dígitos, sin espacios)

const INVITADAS = `${NOMBRE_HIJA} y ${NOMBRE_ESPOSA}`;

const SUGERENCIAS = [
  "Comedia",
  "Animación",
  "Aventura",
  "Fantasía",
  "Acción",
  "Terror",
  "¡Sorpresa!",
];

const DULCERIA = [
  { id: "palomitas", nombre: "Palomitas", emoji: "🍿" },
  { id: "refresco", nombre: "Refresco / Jugo", emoji: "🥤" },
  { id: "chocolates", nombre: "Chocolates", emoji: "🍫" },
  { id: "gomitas", nombre: "Gomitas", emoji: "🍬" },
  { id: "helado", nombre: "Helado", emoji: "🍦" },
];

export default function App() {
  const [abierto, setAbierto] = useState(false);
  const [pelicula, setPelicula] = useState("");
  const [snacks, setSnacks] = useState(["palomitas", "refresco"]);
  const [confirmado, setConfirmado] = useState(false);

  const toggleSnack = (id) => {
    setSnacks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const lanzarConfeti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#fbbf24", "#f59e0b", "#10b981", "#f43f5e", "#ffffff"],
    });
  };

  const enviarConfirmacion = () => {
    setConfirmado(true);
    lanzarConfeti();

    const elegida = pelicula.trim() || "La que elijamos en el momento";
    const listaSnacks =
      snacks.length > 0
        ? DULCERIA.filter((d) => snacks.includes(d.id))
            .map((d) => `${d.emoji} ${d.nombre}`)
            .join(", ")
        : "Por definir";

    const mensaje = encodeURIComponent(
      `¡Ya canjeamos nuestro boleto de Cine en Casa! 🎬\n\n` +
        `👥 Invitadas VIP: ${INVITADAS}\n` +
        `🎥 Película: ${elegida}\n` +
        `🍿 Dulcería: ${listaSnacks}\n\n` +
        `¿A qué hora empieza la función?`
    );

    setTimeout(() => {
      window.open(`https://wa.me/${MI_WHATSAPP}?text=${mensaje}`, "_blank");
    }, 900);
  };

  if (!abierto) {
    return (
      <div className="w-full min-h-dvh bg-zinc-950 text-white flex flex-col items-center justify-center p-5">
        <div className="w-full max-w-sm mx-auto">
          <p className="text-center text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            Invitación Especial para {INVITADAS}
          </p>

          {/* Boleto */}
          <div className="relative bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 border border-amber-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/10">
            {/* Muescas laterales */}
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-zinc-950 border-r border-amber-500/40" />
            <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-zinc-950 border-l border-amber-500/40" />

            {/* Parte superior */}
            <div className="p-7 text-center border-b border-dashed border-amber-500/30">
              <div className="text-5xl mb-3">🎟️</div>
              <h1 className="text-2xl font-extrabold tracking-tight text-amber-400">
                CINE EN CASA
              </h1>
              <p className="text-zinc-300 text-sm mt-1">
                Pase VIP • Exclusivo para{" "}
                <span className="text-white font-semibold">{INVITADAS}</span>
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 text-left bg-zinc-950/60 rounded-2xl p-3.5 border border-zinc-800">
                <div className="col-span-2">
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                    TITULARES
                  </span>
                  <span className="text-sm font-semibold text-amber-300 block">
                    {INVITADAS}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                    SALA
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Sala de Casa
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                    INCLUYE
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Dulcería 🍿
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                    PELÍCULA
                  </span>
                  <span className="text-sm font-semibold text-white">
                    A su elección (cualquier plataforma)
                  </span>
                </div>
              </div>
            </div>

            {/* Parte inferior */}
            <div className="p-6 text-center">
              {/* Código de barras decorativo */}
              <div
                className="h-10 mx-auto max-w-[200px] mb-5 opacity-80 rounded"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, #f4f4f5 0px, #f4f4f5 2px, transparent 2px, transparent 5px, #f4f4f5 5px, #f4f4f5 6px, transparent 6px, transparent 10px)",
                }}
              />

              <button
                onClick={() => setAbierto(true)}
                className="w-full py-3.5 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] transition text-zinc-950 font-extrabold text-base shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                Abrir Cartelera 🎬
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-5 pb-12">
      <div className="max-w-md mx-auto space-y-6">
        {/* Encabezado */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-[0.2em]">
              Cartelera VIP • {INVITADAS}
            </span>
            <h1 className="text-2xl font-extrabold leading-tight">
              ¡Vale por cualquier película!
            </h1>
          </div>
          <button
            onClick={() => setAbierto(false)}
            className="text-xs text-zinc-400 hover:text-white border border-zinc-800 px-3 py-1.5 rounded-full cursor-pointer"
          >
            Ver boleto
          </button>
        </div>

        {/* Tarjeta Vale de Película */}
        <div className="bg-zinc-900 border border-amber-500/30 rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/15 flex items-center justify-center text-2xl">
              🎬
            </div>
            <div>
              <h2 className="font-bold text-lg">Ustedes eligen la función</h2>
              <p className="text-zinc-400 text-sm">
                Canjeable en Netflix, Disney+, Prime o la plataforma que
                quieran.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-2">
              ¿Qué película se les antoja ver?
            </label>
            <input
              type="text"
              value={pelicula}
              onChange={(e) => {
                setPelicula(e.target.value);
                setConfirmado(false);
              }}
              placeholder="Escribe el nombre o género..."
              className="w-full rounded-xl bg-zinc-950 border border-zinc-700 focus:border-amber-400 focus:outline-none px-4 py-3 text-sm text-white placeholder-zinc-500"
            />
          </div>

          {/* Chips rápidos */}
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setPelicula(item);
                  setConfirmado(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer border ${
                  pelicula === item
                    ? "bg-amber-400 text-zinc-950 border-amber-400"
                    : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Sección de Dulcería */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 flex items-center justify-center text-2xl">
              🍿
            </div>
            <div>
              <h2 className="font-bold text-lg">Pequeña Dulcería en Casa</h2>
              <p className="text-zinc-400 text-sm">
                Su boleto incluye derecho a elegir sus snacks favoritos:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {DULCERIA.map((item) => {
              const activo = snacks.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleSnack(item.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left transition cursor-pointer ${
                    activo
                      ? "bg-amber-400/15 border-amber-400 text-white"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                  }`}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className="text-sm font-medium leading-tight">
                    {item.nombre}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Botón de confirmación */}
        <button
          onClick={enviarConfirmacion}
          className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] transition text-zinc-950 font-extrabold text-base shadow-lg shadow-emerald-500/20 cursor-pointer"
        >
          {confirmado
            ? "¡Boleto canjeado! Reenviar por WhatsApp 🎉"
            : "Confirmar función por WhatsApp ✅"}
        </button>

        <p className="text-center text-xs text-zinc-500">
          Válido sin fecha de expiración • Hecho con amor: Papá ❤️
        </p>
      </div>
    </div>
  );
}