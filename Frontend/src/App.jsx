import { useEffect, useState } from "react";

export default function App() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!habit.trim()) return;

    setHabits([
      ...habits,
      {
        id: Date.now(),
        title: habit,
        done: false,
      },
    ]);

    setHabit("");
  };

  const toggleHabit = (id) => {
    setHabits(
      habits.map((h) =>
        h.id === id ? { ...h, done: !h.done } : h
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  const completed = habits.filter((h) => h.done).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white/90 backdrop-blur-lg shadow-2xl p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            🌱 Habit Tracker
          </h1>

          <p className="text-gray-500 mt-2">
            Build better habits every day
          </p>

          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span>
                {completed}/{habits.length}
              </span>
            </div>

            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
                style={{
                  width:
                    habits.length === 0
                      ? "0%"
                      : `${(completed / habits.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input
            value={habit}
            onChange={(e) => setHabit(e.target.value)}
            placeholder="✨ Add a new habit..."
            className="flex-1 rounded-2xl border border-gray-300 px-5 py-3 outline-none focus:ring-4 focus:ring-indigo-300 transition"
          />

          <button
            onClick={addHabit}
            className="rounded-2xl bg-indigo-600 px-8 py-3 text-white font-semibold hover:bg-indigo-700 active:scale-95 transition"
          >
            + Add
          </button>
        </div>

        {/* Habits */}
        <div className="space-y-4">

          {habits.length === 0 && (
            <div className="text-center py-14">
              <div className="text-6xl mb-4">🌿</div>

              <h2 className="text-xl font-semibold text-gray-700">
                No habits yet
              </h2>

              <p className="text-gray-500 mt-2">
                Start building your first habit today.
              </p>
            </div>
          )}

          {habits.map((item) => (
            <div
              key={item.id}
              className="group flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
            >
              <label className="flex items-center gap-4 cursor-pointer flex-1">

                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleHabit(item.id)}
                  className="w-6 h-6 accent-green-500"
                />

                <span
                  className={`text-lg transition ${
                    item.done
                      ? "line-through text-gray-400"
                      : "text-slate-800 font-medium"
                  }`}
                >
                  {item.title}
                </span>
              </label>

              <button
                onClick={() => deleteHabit(item.id)}
                className="w-10 h-10 rounded-full text-red-500 hover:bg-red-100 transition"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}