import styles from './Sidebar.module.css';
import { ChevronRight } from 'lucide-react';
import ArticleCard from './ArticleCard';
import Image from 'next/image';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>Recommended</h2>
        <a href="#" className={styles.viewAll}>
          View all <ChevronRight size={14} />
        </a>
      </div>

      <div className={styles.featured}>
        <div className={styles.featuredImageWrapper}>
          <Image 
            src="/recommended-hero.png" 
            alt="Recommended" 
            fill 
            className={styles.featuredImage}
          />
        </div>
        <div className={styles.featuredContent}>
          <div className="meta" style={{ display: 'flex', gap: '8px', color: 'white', marginBottom: '8px', fontSize: '0.875rem' }}>
            <span style={{ fontWeight: 500 }}>Blockchain News</span>
            <span style={{ opacity: 0.8 }}>• 4 hours ago</span>
          </div>
          <h3 className={styles.featuredTitle}>
            US-Approved Spot Bitcoin ETFs Could Surpass Entire $50 Billion Crypto ETP Market: BitMEX
          </h3>
        </div>
      </div>

      <div className={styles.list}>
        <ArticleCard 
          category="Blockchain News"
          time="4 hours ago"
          title="Over 65% of Crypto-Related Tweets and 84% of Conversations on Reddit Were Positive in 2023"
          hasThumbnail={true}
          thumbnailSrc="/crypto-thumbnail.png"
        />
        <ArticleCard 
          category="Blockchain News"
          time="4 hours ago"
          title="STX Price Prediction: After 126% Price Jump in December, What's in Store for 2024?"
          hasThumbnail={true}
          thumbnailSrc="/crypto-thumbnail.png"
        />
        <ArticleCard 
          category="Blockchain News"
          time="4 hours ago"
          title="US-Approved Spot Bitcoin ETFs Could Surpass Entire $50 Billion Crypto ETP Market: BitMEX"
          hasThumbnail={true}
          thumbnailSrc="/crypto-thumbnail.png"
        />
        <ArticleCard 
          category="Blockchain News"
          time="4 hours ago"
          title="Former FTX CEO Sam Bankman-Fried and Debtors Reach Settlement in Embed Proceeding"
          hasThumbnail={true}
          thumbnailSrc="/crypto-thumbnail.png"
        />
      </div>
    </aside>
  );
}
