"use client";

import { useState } from "react";

export default function TodoList() {
  const [textoTarea, setTextoTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {
    const texto = textoTarea.trim();
    if (!texto) {
      return;
    }

    const nuevaTarea = {
      id: Date.now(),
      texto,
      completada: false,
    };

    setTareas((prev) => [...prev, nuevaTarea]);
    setTextoTarea("");
  };

  const alternarCompletado = (id) => {
    setTareas((prev) =>
      prev.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas((prev) => prev.filter((tarea) => tarea.id !== id));
  };

  return (
    <section className="w-full max-w-xl rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm shadow-zinc-200">
      <h2 className="mb-4 text-2xl font-semibold text-zinc-900">Lista de Tareas</h2>

      <div className="mb-4 flex gap-3">
        <input
          type="text"
          value={textoTarea}
          onChange={(event) => setTextoTarea(event.target.value)}
          placeholder="Escribe una tarea..."
          className="flex-1 rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-900"
        />
        <button
          type="button"
          onClick={agregarTarea}
          className="rounded-2xl bg-zinc-900 px-5 py-3 text-white transition hover:bg-zinc-700"
        >
          Agregar
        </button>
      </div>

      {tareas.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-zinc-300 bg-white px-4 py-5 text-zinc-600">
          No hay tareas aún.
        </p>
      ) : (
        <ul className="space-y-3">
          {tareas.map((tarea) => (
            <li
              key={tarea.id}
              className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm"
            >
              <button
                type="button"
                onClick={() => alternarCompletado(tarea.id)}
                className="text-left"
              >
                <span
                  className={
                    tarea.completada
                      ? "text-zinc-500 line-through"
                      : "text-zinc-900"
                  }
                >
                  {tarea.texto}
                </span>
              </button>
              <button
                type="button"
                onClick={() => eliminarTarea(tarea.id)}
                className="rounded-full bg-red-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
