import styles from './ArticleCard.module.css';
import Image from 'next/image';

interface ArticleCardProps {
  category: string;
  time: string;
  title: string;
  hasThumbnail?: boolean;
  thumbnailSrc?: string;
  isBottomGrid?: boolean;
}

export default function ArticleCard({ category, time, title, hasThumbnail, thumbnailSrc, isBottomGrid }: ArticleCardProps) {
  return (
    <article className={`${styles.card} ${isBottomGrid ? styles.bottomCard : ''}`}>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className="badge">{category}</span>
          <span className="text-xs text-gray">• {time}</span>
        </div>
        <h3 className={styles.title}>{title}</h3>
      </div>
      
      {hasThumbnail && thumbnailSrc && (
        <div className={styles.thumbnail}>
          <Image 
            src={thumbnailSrc} 
            alt="Thumbnail" 
            fill 
            className={styles.image}
            sizes="80px"
          />
        </div>
      )}
    </article>
  );
}
