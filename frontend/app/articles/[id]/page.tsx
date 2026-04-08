import ArticleDetailView from "@/views/ArticleView";

type Props = {
  params: {
    id: string;
  };
};
export default async function ArticleDetailPage({ params }: Props) {
    const { id } = await params
  return <ArticleDetailView id={id} />;
}
