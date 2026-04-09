import { notFound } from "next/navigation";
import ArticleDetailView from "@/views/ArticleDetailView";
import { getArticleDetailServer } from "@/services/article.server";

type Props = {
  params: {
    id: string;
  };
};

export default async function ArticleDetailPage({ params }: Props) {
  const { id } = await params
  const article = await getArticleDetailServer(id);
  if (!article) {
    notFound();
  }

  return <ArticleDetailView id={id} initialArticle={article} />;
}