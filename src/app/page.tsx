import Header from "@/components/Header";
import HeroArticle from "@/components/HeroArticle";
import BottomArticleGrid from "@/components/BottomArticleGrid";
import Sidebar from "@/components/Sidebar";

export const revalidate = 60; // revalidate every minute

async function getNews() {
  try {
    // using cache: 'no-store' during dev so we see updates quickly
    const res = await fetch('http://127.0.0.1:8000/news', { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}

export default async function Home() {
  const news = await getNews();
  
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

  const heroArticle = news[0];
  const bottomArticles = news.slice(1, 4);
  const featuredSidebar = news[4];
  const sidebarArticles = news.slice(5, 9); // if there's enough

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
          <BottomArticleGrid articles={bottomArticles} />
        </div>
        <div className="sidebar-right">
          <Sidebar featured={featuredSidebar} articles={sidebarArticles} />
        </div>
      </main>
    </div>
  );
}
