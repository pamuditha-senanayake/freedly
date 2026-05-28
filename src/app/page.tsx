import Header from "@/components/Header";
import HeroArticle from "@/components/HeroArticle";
import BottomArticleGrid from "@/components/BottomArticleGrid";
import Sidebar from "@/components/Sidebar";

export const revalidate = 60; // revalidate every minute

async function getNews() {
  try {
    // using cache: 'no-store' during dev so we see updates quickly
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    const res = await fetch(`${apiUrl}/news`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const news = await getNews();
  const { category = 'All' } = await searchParams;
  
  if (!news || news.length < 5) {
    return (
      <div className="app-container">
        <Header />
        <main className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <p>Failed to load news. Ensure the FastAPI backend is running on port 8000.</p>
        </main>
      </div>
    );
  }

  // Filter based on selected category
  const filtered = category === 'All'
    ? news
    : news.filter((art: any) => 
        art.category.toLowerCase().includes(category.toLowerCase()) ||
        category.toLowerCase().includes(art.category.toLowerCase())
      );

  if (filtered.length === 0) {
    return (
      <div className="app-container">
        <Header />
        <main className="main-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flex: 1, padding: '48px' }}>
          <h2>No articles found</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            We couldn&apos;t find any articles under the &ldquo;{category}&rdquo; category right now.
          </p>
        </main>
      </div>
    );
  }

  const heroArticle = filtered[0];
  const bottomArticles = filtered.slice(1, Math.min(filtered.length, 4));
  const featuredSidebar = filtered[4];
  const sidebarArticles = filtered.slice(5, 9);

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <div className="content-left">
          <HeroArticle 
            title={heroArticle.title}
            category={heroArticle.category}
            time={heroArticle.published}
            link={heroArticle.link}
          />
          {bottomArticles.length > 0 && <BottomArticleGrid articles={bottomArticles} />}
        </div>
        {featuredSidebar && (
          <div className="sidebar-right">
            <Sidebar featured={featuredSidebar} articles={sidebarArticles} />
          </div>
        )}
      </main>
    </div>
  );
}
