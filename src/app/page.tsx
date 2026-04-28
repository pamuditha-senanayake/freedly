import styles from "./page.module.css";
import Header from "@/components/Header";
import HeroArticle from "@/components/HeroArticle";
import BottomArticleGrid from "@/components/BottomArticleGrid";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <div className="content-left">
          <HeroArticle />
          <BottomArticleGrid />
        </div>
        <div className="sidebar-right">
          <Sidebar />
        </div>
      </main>
    </div>
  );
}
