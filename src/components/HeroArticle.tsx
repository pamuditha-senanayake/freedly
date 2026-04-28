import styles from './HeroArticle.module.css';
import { ArrowRight } from 'lucide-react';

export default function HeroArticle() {
  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.badgeWrapper}>
          <span className={styles.badgeLabel}>BEST OF THE WEEK</span>
        </div>
        
        <div className={styles.meta}>
          <span className="badge">Blockchain News</span>
          <span className="text-sm text-gray">• 4 hours ago</span>
        </div>
        
        <h1 className={styles.title}>
          Top Analyst Unveils Ethereum Catalyst That Could Trigger Nearly 50% Surge for ETH – Here's His Outlook
        </h1>
        
        <div className={styles.tags}>
          <span className={styles.tag}>#Ethereum</span>
          <span className={styles.tag}>#Analytics</span>
        </div>
        
        <button className="btn btn-primary">
          Read article <ArrowRight size={16} />
        </button>
      </div>
      
      <div className={styles.blobsContainer}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
        <div className={styles.blob3}></div>
      </div>
    </div>
  );
}
