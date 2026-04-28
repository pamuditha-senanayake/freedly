import styles from './BottomArticleGrid.module.css';
import ArticleCard from './ArticleCard';

export default function BottomArticleGrid() {
  return (
    <div className={styles.grid}>
      <ArticleCard 
        category="Blockchain News"
        time="4 hours ago"
        title="Top Analyst Unveils Ethereum Catalyst That Could Trigger Nearly 50%..."
        isBottomGrid={true}
      />
      <ArticleCard 
        category="Blockchain News"
        time="4 hours ago"
        title="Over 65% of Crypto-Related Tweets and 84% of Conversations on Red..."
        isBottomGrid={true}
      />
      <ArticleCard 
        category="Blockchain News"
        time="4 hours ago"
        title="STX Price Prediction: After 126% Price Jump in December, What's in Sto..."
        isBottomGrid={true}
      />
    </div>
  );
}
