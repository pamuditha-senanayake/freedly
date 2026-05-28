import styles from './HeroArticle.module.css';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { slugify } from '@/lib/utils';

interface HeroArticleProps {
  title: string;
  category: string;
  time: string;
  link: string;
}

export default function HeroArticle({ title, category, time }: HeroArticleProps) {
  const articleSlug = slugify(title);

  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.badgeWrapper}>
          <span className={styles.badgeLabel}>LATEST NEWS</span>
        </div>
        
        <div className={styles.meta}>
          <span className="badge">{category}</span>
          <span className="text-sm text-gray">• {time}</span>
        </div>
        
        <h1 className={styles.title}>
          {title}
        </h1>
        
        <Link href={`/article/${articleSlug}`} className="btn btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Read article <ArrowRight size={16} />
        </Link>
      </div>
      
      <div className={styles.blobsContainer}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
        <div className={styles.blob3}></div>
      </div>
    </div>
  );
}
