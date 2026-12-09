"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";

type Category = "Health" | "Learning" | "Productivity";

type Habit = {
  id: number;
  title: string;
  category: Category;
  description: string;
  completed: boolean;
};

const initialHabits: Habit[] = [
  {
    id: 1,
    title: "Drink a glass of water",
    category: "Health",
    description: "Start the morning with a little hydration.",
    completed: false,
  },
  {
    id: 2,
    title: "Take a mindful walk",
    category: "Health",
    description: "Step outside and get some fresh air.",
    completed: false,
  },
  {
    id: 3,
    title: "Read for 20 minutes",
    category: "Learning",
    description: "Make a little room for a good book.",
    completed: false,
  },
  {
    id: 4,
    title: "Practice a new skill",
    category: "Learning",
    description: "Spend a focused moment learning something new.",
    completed: false,
  },
  {
    id: 5,
    title: "Plan the day",
    category: "Productivity",
    description: "Choose the few things that matter most today.",
    completed: false,
  },
  {
    id: 6,
    title: "Tidy your workspace",
    category: "Productivity",
    description: "Reset your space for a clearer mind.",
    completed: false,
  },
];

const categories = ["All", "Health", "Learning", "Productivity"] as const;
type FilterCategory = (typeof categories)[number];

export default function Home() {
  const [habits, setHabits] = useState(initialHabits);
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("Health");
  const nextId = useRef(initialHabits.length + 1);

  const completedCount = habits.filter((habit) => habit.completed).length;
  const visibleHabits =
    filter === "All"
      ? habits
      : habits.filter((habit) => habit.category === filter);

  function toggleHabit(id: number) {
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit,
      ),
    );
  }

  function addHabit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      return;
    }

    setHabits((currentHabits) => [
      ...currentHabits,
      {
        id: nextId.current++,
        title: trimmedTitle,
        category,
        description: trimmedDescription,
        completed: false,
      },
    ]);
    setTitle("");
    setDescription("");
    setFilter("All");
  }

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#20211f]">
      <header className="border-b border-[#e7e7e3] bg-white">
        <div className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Habitly home"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#20211f] text-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="size-4.5"
              >
                <path
                  d="m5 10 3.2 3.2L15.5 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[17px] font-semibold tracking-[-0.04em]">
              habitly
            </span>
          </Link>
          <span className="hidden text-sm font-medium text-[#686963] sm:inline">
            A fresh start, every day
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-8 sm:pt-14">
        <section className="mb-9 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
          <div className="min-w-0 flex-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#73746d]">
              Your daily check-in
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.055em] sm:text-[40px]">
              Small steps, every day.
            </h1>
            <p className="mt-2 max-w-lg text-[15px] leading-6 text-[#73746d]">
              Build a routine that feels good, one habit at a time.
            </p>
          </div>

          <div
            className="w-full rounded-xl border border-[#e7e7e3] bg-white p-4 md:w-56 md:shrink-0"
            aria-live="polite"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-sm font-medium">Today&apos;s progress</span>
              <span className="text-sm font-semibold tabular-nums">
                {completedCount} / {habits.length}
              </span>
            </div>
            <div
              className="h-1.5 overflow-hidden rounded-full bg-[#eeefec]"
              role="progressbar"
              aria-label="Today's completed habits"
              aria-valuemin={0}
              aria-valuemax={habits.length}
              aria-valuenow={completedCount}
            >
              <div
                className="h-full rounded-full bg-[#343631] transition-[width]"
                style={{
                  width: `${habits.length ? (completedCount / habits.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        </section>

        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
          <section className="min-w-0" aria-labelledby="habits-heading">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="habits-heading"
                  className="text-lg font-semibold tracking-[-0.03em]"
                >
                  Your habits
                </h2>
                <p className="mt-0.5 text-sm text-[#73746d]">
                  {completedCount === habits.length && habits.length > 0
                    ? "You've checked in on everything."
                    : `${habits.length - completedCount} left for today`}
                </p>
              </div>
              <span className="text-sm text-[#73746d]">
                {visibleHabits.length}{" "}
                {visibleHabits.length === 1 ? "habit" : "habits"}
              </span>
            </div>

            <div className="mb-4 flex flex-wrap gap-1.5">
              {categories.map((item) => {
                const isSelected = filter === item;

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    aria-pressed={isSelected}
                    className={`shrink-0 rounded-full border px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20211f] sm:px-3.5 sm:text-sm ${
                      isSelected
                        ? "border-[#20211f] bg-[#20211f] text-white"
                        : "border-[#e1e2dd] bg-white text-[#686963] hover:border-[#b9bab3] hover:text-[#20211f]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <ul className="divide-y divide-[#ededea] overflow-hidden rounded-xl border border-[#e7e7e3] bg-white">
              {visibleHabits.map((habit) => (
                <li
                  key={habit.id}
                  className={`flex flex-col items-stretch gap-3 px-4 py-4.25 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 ${
                    habit.completed ? "bg-[#fbfbfa]" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <h3
                        className={`min-w-0 [overflow-wrap:anywhere] text-[15px] font-medium tracking-[-0.02em] ${
                          habit.completed
                            ? "text-[#898a84] line-through"
                            : "text-[#20211f]"
                        }`}
                      >
                        {habit.title}
                      </h3>
                      <span className="rounded-full bg-[#f1f1ef] px-2 py-0.5 text-[11px] font-medium text-[#686963]">
                        {habit.category}
                      </span>
                    </div>
                    <p className="text-sm leading-5 text-[#73746d] [overflow-wrap:anywhere]">
                      {habit.description}
                    </p>
                  </div>
                  <label
                    htmlFor={`habit-${habit.id}`}
                    className="flex min-h-10 shrink-0 cursor-pointer self-end items-center justify-end gap-2.5 px-2 text-right sm:min-h-0 sm:self-auto sm:px-0"
                  >
                    <span className="text-[11px] font-medium text-[#73746d] sm:text-xs">
                      Done today
                    </span>
                    <input
                      id={`habit-${habit.id}`}
                      type="checkbox"
                      aria-label={`Done today: ${habit.title}`}
                      checked={habit.completed}
                      onChange={() => toggleHabit(habit.id)}
                      className="size-4.5 cursor-pointer accent-[#20211f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20211f]"
                    />
                  </label>
                </li>
              ))}
              {visibleHabits.length === 0 && (
                <li className="px-5 py-10 text-center text-sm text-[#73746d]">
                  No habits in this category yet.
                </li>
              )}
            </ul>
          </section>

          <aside className="min-w-0 rounded-xl border border-[#e7e7e3] bg-white p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-semibold tracking-[-0.03em]">
                Add a habit
              </h2>
              <p className="mt-1 text-sm leading-5 text-[#73746d]">
                Keep it simple and make it your own.
              </p>
            </div>

            <form onSubmit={addHabit} className="space-y-4">
              <div>
                <label
                  htmlFor="habit-title"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Habit name
                </label>
                <input
                  id="habit-title"
                  type="text"
                  required
                  pattern=".*\S.*"
                  maxLength={60}
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Stretch for 5 minutes"
                  className="w-full rounded-lg border border-[#e1e2dd] bg-white px-3 py-2.5 text-sm outline-none placeholder:text-[#a0a19a] focus:border-[#777870] focus:ring-2 focus:ring-[#20211f]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="habit-category"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Category
                </label>
                <select
                  id="habit-category"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as Category)
                  }
                  className="w-full rounded-lg border border-[#e1e2dd] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#777870] focus:ring-2 focus:ring-[#20211f]/10"
                >
                  <option value="Health">Health</option>
                  <option value="Learning">Learning</option>
                  <option value="Productivity">Productivity</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="habit-description"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Short description
                </label>
                <textarea
                  id="habit-description"
                  required
                  maxLength={120}
                  rows={3}
                  value={description}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    event.currentTarget.setCustomValidity(
                      value.trim() ? "" : "Please enter a short description.",
                    );
                    setDescription(value);
                  }}
                  placeholder="What does this habit look like?"
                  className="w-full resize-y rounded-lg border border-[#e1e2dd] bg-white px-3 py-2.5 text-sm leading-5 outline-none placeholder:text-[#a0a19a] focus:border-[#777870] focus:ring-2 focus:ring-[#20211f]/10"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#20211f] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#383a35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20211f]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-4"
                >
                  <path
                    d="M10 4v12M4 10h12"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                Add habit
              </button>
            </form>
          </aside>
        </div>

        <footer className="mt-10 border-t border-[#e7e7e3] pt-5 text-center text-xs text-[#898a84]">
          Progress, not perfection.
        </footer>
      </main>
    </div>
  );
}
