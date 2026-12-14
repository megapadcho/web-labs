function PersonalInfo() {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Особисті дані</h2>
      <ul className="space-y-2">
        <li>Email: <a className="text-blue-600 hover:underline" href="mailto:titovcontact@gmail.com">titovcontact@gmail.com</a></li>
        <li>Телефон: <a className="text-blue-600 hover:underline" href="tel:+480000000">+480000000</a></li>
        <li>Адреса: вул. Бидгоська, 30-056 Краків</li>
        <li>Громадянство: українське</li>
      </ul>
    </section>
  );
}

export default PersonalInfo;