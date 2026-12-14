function Hobbies() {
  const hobbies = [
    "Розробка ігор (game development)",
    "Графіка",
    "Сучасні технології та AI-інструменти",
  ];

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Хобі та інтереси</h2>
      <ul className="flex flex-wrap gap-2">
        {hobbies.map((hobby) => (
          <li
            key={hobby}
            className="rounded-full bg-indigo-100 dark:bg-indigo-900 px-4 py-1 text-sm text-indigo-800 dark:text-indigo-200 transition hover:scale-105 hover:bg-indigo-600 hover:text-white"
          >
            {hobby}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Hobbies;