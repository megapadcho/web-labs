import { useEffect, useState } from "react";

function Footer() {
  const [info, setInfo] = useState({});

  useEffect(() => {
    const systemInfo = {
      browser: navigator.userAgent,
      os: navigator.platform,
      language: navigator.language,
      languages: navigator.languages.join(", "),
      cookies: navigator.cookieEnabled,
      online: navigator.onLine,
      cores: navigator.hardwareConcurrency,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen: `${window.screen.width}x${window.screen.height}`,
    };

    localStorage.setItem("systemInfo", JSON.stringify(systemInfo));
    setInfo(JSON.parse(localStorage.getItem("systemInfo")));
  }, []);

  const rows = [
    ["Браузер", info.browser],
    ["ОС", info.os],
    ["Мова", info.language],
    ["Мови браузера", info.languages],
    ["Cookies", info.cookies ? "увімкнені" : "вимкнені"],
    ["Інтернет", info.online ? "є" : "немає"],
    ["Ядра процесора", info.cores],
    ["Часовий пояс", info.timezone],
    ["Екран", info.screen],
  ];

  return (
    <footer className="mt-6 border-t border-slate-300 dark:border-slate-600 px-6 py-8 text-slate-500 dark:text-slate-400">
      <p className="text-center">
        Зв'язатися зі мною:{" "}
        <a
          className="font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-200 hover:underline"
          href="mailto:titovcontact@gmail.com"
        >
          titovcontact@gmail.com
        </a>
      </p>

      <section className="mx-auto mt-6 max-w-5xl">
        <h2 className="mb-3 text-lg font-bold text-slate-700 dark:text-slate-300">
          Системна інформація
        </h2>
        <dl className="grid gap-x-6 gap-y-1 text-sm md:grid-cols-[160px_1fr]">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-semibold">{label}</dt>
              <dd className="break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </footer>
  );
}

export default Footer;