"use client"; // This is essential for hooks like useState

import React, { useState } from "react";
import { Habit } from "../types/habits";

export default function CreateHabitForm() {
  // 1. Initialize the state using our Habit interface
  const [habit, setHabit] = useState<Partial<Habit>>({
    name: "",
    goalValue: 0,
    goalUnit: "",
    symbioteTone: "The Motivator (Positive)",
  });

  // 2. The Logic to capture the "Sync"
  const handleSync = () => {
    if (!habit.name || !habit.goalValue) {
      alert("Host, please provide a name and target for the sync.");
      return;
    }

    console.log("Symbiotic Link Established:", habit);
    alert(`Success! The Symbiote is now tracking: ${habit.name}`);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-slate-900 rounded-3xl border border-indigo-500/30 shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-6">
        Sync with your Symbiote
      </h2>

      <div className="space-y-4">
        {/* Habit Name */}
        <div>
          <label className="block text-slate-400 text-sm mb-1">
            What are we mastering?
          </label>
          <input
            type="text"
            value={habit.name}
            onChange={(e) => setHabit({ ...habit, name: e.target.value })}
            placeholder="e.g. 11km Morning Run"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        {/* Goal & Units */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-slate-400 text-sm mb-1">Target</label>
            <input
              type="number"
              onChange={(e) =>
                setHabit({ ...habit, goalValue: Number(e.target.value) })
              }
              placeholder="11"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:border-indigo-500 outline-none"
            />
          </div>
          <div className="flex-1">
            <label className="block text-slate-400 text-sm mb-1">Unit</label>
            <input
              type="text"
              onChange={(e) => setHabit({ ...habit, goalUnit: e.target.value })}
              placeholder="km / hrs"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:border-indigo-500 outline-none"
            />
          </div>
        </div>

        {/* Symbiote Personality */}
        <div>
          <label className="block text-slate-400 text-sm mb-1">
            Symbiote Personality
          </label>
          <select
            onChange={(e) =>
              setHabit({ ...habit, symbioteTone: e.target.value })
            }
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none"
          >
            <option>The Motivator (Positive)</option>
            <option>The Stoic (Direct)</option>
            <option>The Beast (Aggressive)</option>
          </select>
        </div>

        <button
          onClick={handleSync}
          className="w-full mt-4 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-500 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
        >
          Initialize Sync
        </button>
      </div>
    </div>
  );
}
