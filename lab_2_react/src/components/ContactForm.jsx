import { useEffect, useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/mbgyoabl";
const DELAY_MS = 3000; 

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("contactFormClosed") === "true") return;

    const timer = setTimeout(() => setIsOpen(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  function closeForm() {
    setIsOpen(false);
    sessionStorage.setItem("contactFormClosed", "true");
  }

  if (!isOpen) return null;

  const inputClass =
    "w-full rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 p-8 shadow-2xl">
        <h2 id="contact-title" className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">
          Зворотний зв'язок
        </h2>

        <form action={FORMSPREE_URL} method="POST" className="space-y-4">
          <input className={inputClass} name="name" required placeholder="Ім'я" />
          <input
            className={inputClass}
            name="email"
            type="email"
            required
            placeholder="Email"
          />
          <input
            className={inputClass}
            name="phone"
            type="tel"
            required
            placeholder="Номер телефону"
          />
          <textarea
            className={inputClass}
            name="message"
            rows="4"
            required
            placeholder="Повідомлення"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            Надіслати
          </button>
        </form>

        <button
          type="button"
          onClick={closeForm}
          className="mt-3 w-full rounded-lg border border-slate-300 dark:border-slate-600 py-2 text-slate-600 dark:text-slate-400 transition hover:bg-slate-100"
        >
          Закрити
        </button>
      </div>
    </div>
  );
}

export default ContactForm;