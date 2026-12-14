function Experience() {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl md:col-span-2">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Досвід роботи</h2>
      <article>
        <h3 className="text-lg font-semibold">
          Консультант з обслуговування клієнтів у магазині електроніки
        </h3>
        <p className="text-slate-600 dark:text-slate-400">Компанія «Titan», Львів</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">лип. 2025 — вер. 2025</p>
        <p className="mt-2 leading-7">
          Активне обслуговування клієнтів відповідно до стандартів компанії.
          Дбання про належну експозицію товару в торговому залі.
        </p>
      </article>
    </section>
  );
}

export default Experience;