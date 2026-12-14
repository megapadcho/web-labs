function Languages() {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Мови</h2>
      <ul className="space-y-2">
        <li className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
          <span>Українська</span><span className="font-semibold">C1</span>
        </li>
        <li className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
          <span>Польська</span><span className="font-semibold">B1</span>
        </li>
        <li className="flex justify-between">
          <span>Англійська</span><span className="font-semibold">B2</span>
        </li>
      </ul>
    </section>
  );
}

export default Languages;