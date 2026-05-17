"use client";

import { useState } from "react";

const equiposLigaArgentina = [
  "River Plate",
  "Boca Juniors",
  "Racing Club",
  "Independiente",
  "San Lorenzo",
  "Estudiantes de La Plata",
  "Gimnasia y Esgrima La Plata",
  "Vélez Sarsfield",
  "Huracán",
  "Lanús",
  "Banfield",
  "Talleres de Córdoba",
  "Belgrano",
  "Instituto",
  "Rosario Central",
  "Newell's Old Boys",
  "Unión de Santa Fe",
  "Colón",
  "Atlético Tucumán",
  "Tucumán",
  "Central Córdoba",
  "Sarmiento",
  "Defensa y Justicia",
  "Argentinos Juniors",
  "Platense",
  "Tigre",
  "Barracas Central",
  "Arsenal de Sarandí",
  "Godoy Cruz",
  "Independiente Rivadavia",
  "Deportivo Riestra",
  "San Martín de San Juan",
  "Aldosivi",
  "Temperley",
  "Chacarita Juniors",
  "Almirante Brown",
  "Quilmes",
  "Ferro Carril Oeste",
  "Chicago",
  "Atlanta",
];

export default function BuscadorPeliculas() {
  const [busqueda, setBusqueda] = useState("");

  const equiposFiltrados = equiposLigaArgentina.filter((equipo) =>
    equipo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <section className="w-full max-w-xl rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm shadow-zinc-200">
      <h2 className="mb-4 text-2xl font-semibold text-zinc-900">Buscador de Equipos</h2>
      <input
        type="text"
        value={busqueda}
        onChange={(event) => setBusqueda(event.target.value)}
        placeholder="Escribe el nombre de un equipo..."
        className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-900"
      />

      <div className="mt-6">
        {equiposFiltrados.length > 0 ? (
          <ul className="space-y-2">
            {equiposFiltrados.map((equipo) => (
              <li
                key={equipo}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 shadow-sm"
              >
                {equipo}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-red-300 bg-red-50 px-4 py-3 text-red-700">
            Sin resultados
          </p>
        )}
      </div>
    </section>
  );
}
