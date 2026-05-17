import BuscadorPeliculas from "./components/BuscadorPeliculas";
import TodoList from "./components/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-10 sm:px-10">
        <header className="space-y-3 text-center sm:text-left">
          <h1 className="text-4xl font-semibold">React</h1>
          <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Buscador de películas y lista de tareas, Trabajo Practico useState
          </p>
        </header>

        <div className="grid gap-8 xl:grid-cols-2">
          <BuscadorPeliculas />
          <TodoList />
        </div>
      </main>
    </div>
  );
}
