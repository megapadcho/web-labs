function Education() {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl md:col-span-2">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Освіта</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <article>
          <h3 className="text-lg font-semibold">Політологія, бакалаврат, 2 курс</h3>
          <p className="text-slate-600 dark:text-slate-400">Ягеллонський університет, Краків</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">жовт. 2025 — наразі</p>
          <p className="mt-2 leading-7">
            Денна форма навчання. Активна участь у житті університету та
            співтворення студентських ініціатив, зокрема проєкту організації
            Front Akademicki.
          </p>
        </article>
        <article>
          <h3 className="text-lg font-semibold">Додаткова освіта: Кібербезпека, 2 курс</h3>
          <p className="text-slate-600 dark:text-slate-400">Національний університет «Львівська політехніка»</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">вер. 2025 — наразі</p>
          <p className="mt-2 leading-7">
            Дистанційна форма навчання. Розвиток технічних компетенцій, знань у
            сфері безпеки інформаційних систем, аналітики та ефективного
            управління часом.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Education;