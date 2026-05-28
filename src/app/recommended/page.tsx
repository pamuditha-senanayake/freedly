import Header from "@/components/Header";
import SwipeCard from "@/components/SwipeCard";

export const revalidate = 60; // revalidate every minute

async function getNews() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    const res = await fetch(`${apiUrl}/news`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}

export default async function RecommendedPage() {
  const news = await getNews();

  return (
    <div className="app-container">
      <Header />
      <main className="main-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 'calc(100vh - 80px)', padding: '24px 32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '24px', alignSelf: 'flex-start' }}>Recommended For You</h1>
        
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
          {news && news.length > 0 ? (
            <SwipeCard articles={news} />
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No recommended articles available right now.</p>
          )}
        </div>
      </main>
    </div>
  );
}
