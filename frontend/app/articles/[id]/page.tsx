import ArticleDetailView from "@/views/ArticleDetailView";
import { articleServices } from "@/services/article.service";

type Props = {
  params: {
    id: string;
  };
};

export default async function ArticleDetailPage({ params }: Props) {
  const { id } = await params;
  let article = null;
  try {
    article = await articleServices.getArticleDetail(id);
  } catch (error) {
    article = null;
  }
  return <ArticleDetailView id={id} initialArticle={article} />;
}