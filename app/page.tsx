import CreateHabitForm from "../components/CreateHabitForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      <h1 className="text-indigo-500 text-xs font-mono mb-8 tracking-widest uppercase">
        System Status: Symbiotic Link Active
      </h1>
      <CreateHabitForm />
    </main>
  );
}
