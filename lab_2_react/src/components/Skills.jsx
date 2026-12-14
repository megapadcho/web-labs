function Skills() {
  const skills = [
    "Обслуговування клієнтів",
    "Роздрібні продажі",
    "Міжособистісна комунікація",
    "Командна робота",
    "Студентські ініціативи",
  ];

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Навички</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full bg-blue-100 dark:bg-blue-900 px-4 py-1 text-sm text-blue-800 dark:text-blue-200 transition hover:scale-105 hover:bg-blue-600 hover:text-white"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;