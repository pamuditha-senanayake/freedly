import styles from './BottomArticleGrid.module.css';
import ArticleCard from './ArticleCard';

interface Article {
  title: string;
  category: string;
  published: string;
  link: string;
  thumbnail?: string | null;
}

interface BottomGridProps {
  articles: Article[];
}

export default function BottomArticleGrid({ articles }: BottomGridProps) {
  return (
    <div className={styles.grid}>
      {articles.map((article, idx) => (
        <ArticleCard 
          key={idx}
          category={article.category}
          time={article.published}
          title={article.title}
          link={article.link}
          isBottomGrid={true}
        />
      ))}
    </div>
  );
}
