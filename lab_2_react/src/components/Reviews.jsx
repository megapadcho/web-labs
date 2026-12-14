import { useEffect, useState } from "react";


const URL = "https://jsonplaceholder.typicode.com/posts/23/comments";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadReviews() {
      try {
        const response = await fetch(URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Помилка завантаження: ${response.status}`);
        }
        const data = await response.json();
        setReviews(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadReviews();
    return () => controller.abort();
  }, []);

  return (
    <section className="md:col-span-2">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">
        Відгуки роботодавців
      </h2>

      {loading && <p className="text-slate-500 dark:text-slate-400">Завантаження відгуків...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl"
          >
            <h3 className="text-lg font-semibold capitalize">{review.name}</h3>
            <p className="text-sm text-blue-600">{review.email}</p>
            <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">{review.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;