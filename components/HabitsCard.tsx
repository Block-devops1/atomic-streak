import { CheckCircle, Flame } from "lucide-react";

export default function HabitCard({
  name,
  streak,
  goal,
}: {
  name: string;
  streak: number;
  goal: string;
}) {
  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-white">{name}</h3>
        <div className="flex items-center text-orange-500">
          <Flame size={20} fill="currentColor" />
          <span className="ml-1 font-mono font-bold text-lg">{streak}</span>
        </div>
      </div>
      <p className="text-slate-400 text-sm mb-4">Goal: {goal}</p>
      <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all active:scale-95 flex justify-center items-center gap-2">
        <CheckCircle size={20} />
        Complete Today
      </button>
    </div>
  );
}
