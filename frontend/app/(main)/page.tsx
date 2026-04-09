import HomeView from "@/views/HomeView";
import { getPublishedArticlesServer } from "@/services/article.server";

export default async function HomePage() {
  const articles = await getPublishedArticlesServer();
  
  return <HomeView initialArticles={articles} />;
}