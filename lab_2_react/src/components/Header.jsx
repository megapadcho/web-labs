function Header({ theme, onToggleTheme }) {
  return (
    <header className="relative bg-linear-to-r from-emerald-600 to-teal-600 px-6 py-14 text-center text-white shadow-lg">
      <button
        type="button"
        onClick={onToggleTheme}
        className="absolute right-4 top-4 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white/30"
      >
        {theme === 'dark' ? 'Світла тема' : 'Темна тема'}
      </button>

      <h1 className="text-4xl font-bold tracking-wide md:text-5xl">
        Oleksandr Titov
      </h1>
      <p className="mt-4 text-lg opacity-90">
        Студент: політологія (УЯ) та кібербезпека (НУ «Львівська політехніка»)
      </p>
    </header>
  );
}

export default Header;