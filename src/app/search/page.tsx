import Header from "@/components/Header";
import ArticleCard from "@/components/ArticleCard";
import styles from "./page.module.css";

async function fetchSearchResults(query: string) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    const res = await fetch(`${apiUrl}/search?q=${encodeURIComponent(query)}`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (e) {
    return [];
  }
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = "" } = await searchParams;
  const results = q ? await fetchSearchResults(q) : [];

  return (
    <div className="app-container">
      <Header />
      <main className="main-content" style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '32px' }}>
        <div className={styles.header}>
          <h1 className={styles.title}>Search Results</h1>
          {q && (
            <p className={styles.subtitle}>
              Showing results for &ldquo;<span className={styles.query}>{q}</span>&rdquo;
            </p>
          )}
        </div>

        {results.length > 0 ? (
          <div className={styles.grid}>
            {results.map((article: any, idx: number) => (
              <ArticleCard
                key={idx}
                category={article.category}
                time={article.published}
                title={article.title}
                link={article.link}
                hasThumbnail={true}
                thumbnailSrc={article.thumbnail || "/crypto-thumbnail.png"}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h2>No results found</h2>
            <p>We couldn&apos;t find any articles matching your search query. Try checking your spelling or search for something else.</p>
          </div>
        )}
      </main>
    </div>
  );
}
