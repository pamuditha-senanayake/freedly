import styles from './Sidebar.module.css';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import ArticleCard from './ArticleCard';
import { slugify } from '@/lib/utils';

interface Article {
  title: string;
  category: string;
  published: string;
  link: string;
  thumbnail?: string | null;
}

interface SidebarProps {
  featured: Article;
  articles: Article[];
}

export default function Sidebar({ featured, articles }: SidebarProps) {
  const featuredSlug = slugify(featured.title);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>Recommended</h2>
        <Link href="/recommended" className={styles.viewAll}>
          View all <ChevronRight size={14} />
        </Link>
      </div>

      <Link href={`/article/${featuredSlug}`} className={styles.featured}>
        <div className={styles.featuredImageWrapper}>
          <img 
            src={featured.thumbnail || "/recommended-hero.png"} 
            alt="Recommended" 
            className={styles.featuredImage}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div className={styles.featuredContent}>
          <div className="meta" style={{ display: 'flex', gap: '8px', color: 'white', marginBottom: '8px', fontSize: '0.875rem' }}>
            <span style={{ fontWeight: 500 }}>{featured.category}</span>
            <span style={{ opacity: 0.8 }}>• {featured.published}</span>
          </div>
          <h3 className={styles.featuredTitle}>
            {featured.title}
          </h3>
        </div>
      </Link>

      <div className={styles.list}>
        {articles.map((article, idx) => (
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
    </aside>
  );
}
