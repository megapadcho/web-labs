function Projects() {
  return (
    <section className="md:col-span-2">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Проєкти</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl">
          <h3 className="text-lg font-semibold">FinCore Solutions</h3>
          <p className="mt-2 leading-7">
            Академічний проєкт, реалізований для технічного університету.
            Розроблення та впровадження архітектури безпечної інформаційної
            системи, оптимізація backend-коду та інтеграція модулів,
            відповідальних за стабільну обробку даних.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl">
          <h3 className="text-lg font-semibold">Front Akademicki</h3>
          <p className="mt-2 leading-7">
            Співтворення незалежної студентської ініціативи в Ягеллонському
            університеті. Розроблення візуальної айдентики, підготовка
            організаційної документації, а також планування та реалізація
            комунікаційної стратегії в соціальних мережах.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Projects;