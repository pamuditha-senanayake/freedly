import Header from "@/components/Header";
import { slugify } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import BookmarkButton from "@/components/BookmarkButton";

async function getArticleBySlug(slug: string) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    const res = await fetch(`${apiUrl}/news`, { cache: 'no-store' });
    if (!res.ok) return null;
    const news = await res.json();
    return news.find((article: any) => slugify(article.title) === slug);
  } catch (e) {
    return null;
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return (
      <div className="app-container">
        <Header />
        <main className="main-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px' }}>
          <h1 style={{ marginBottom: '16px' }}>Article Not Found</h1>
          <p style={{ marginBottom: '24px', color: 'var(--text-secondary)' }}>The requested news article could not be located.</p>
          <Link href="/" className="btn btn-primary">Return to Home</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Header />
      <main className="main-content" style={{ display: 'block', maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
          <ArrowLeft size={16} /> Back to news feed
        </Link>
        
        <article className="glass-card" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px', background: 'rgba(255, 255, 255, 0.75)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <span className="badge" style={{ textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>{article.category}</span>
            <BookmarkButton
              title={article.title}
              summary={article.summary}
              link={article.link}
              category={article.category}
              thumbnail={article.thumbnail}
              published={article.published}
            />
          </div>

          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.25, color: 'var(--text-primary)', letterSpacing: '-0.02em', margin: 0 }}>
            {article.title}
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
            Published on {article.published}
          </p>

          {article.thumbnail && (
            <div style={{ width: '100%', height: '400px', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.06)' }}>
              <img src={article.thumbnail} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}

          <div style={{ fontSize: '1.15rem', lineHeight: 1.7, color: 'var(--text-primary)', margin: '12px 0 24px 0', fontWeight: 400 }}>
            {article.summary}
          </div>

          <a href={article.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', padding: '12px 24px', fontSize: '1rem', width: 'fit-content', boxShadow: '0 4px 14px rgba(99, 102, 241, 0.1)', background: 'var(--accent-color)', color: 'white' }}>
            Read full story at source <ExternalLink size={18} />
          </a>
        </article>
      </main>
    </div>
  );
}
