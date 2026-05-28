import styles from './ArticleCard.module.css';
import Link from 'next/link';
import { slugify } from '@/lib/utils';

interface ArticleCardProps {
  category: string;
  time: string;
  title: string;
  hasThumbnail?: boolean;
  thumbnailSrc?: string | null;
  isBottomGrid?: boolean;
  link?: string;
}

export default function ArticleCard({ category, time, title, hasThumbnail, thumbnailSrc, isBottomGrid }: ArticleCardProps) {
  const articleSlug = slugify(title);

  return (
    <Link href={`/article/${articleSlug}`} className={`${styles.card} ${isBottomGrid ? styles.bottomCard : ''}`}>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className="badge">{category}</span>
          <span className="text-xs text-gray">• {time}</span>
        </div>
        <h3 className={styles.title}>{title}</h3>
      </div>
      
      {hasThumbnail && thumbnailSrc && (
        <div className={styles.thumbnail}>
          <img 
            src={thumbnailSrc} 
            alt="Thumbnail" 
            className={styles.image}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      )}
    </Link>
  );
}
