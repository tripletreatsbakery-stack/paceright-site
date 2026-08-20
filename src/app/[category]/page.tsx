import CategoryPage from "@/components/CategoryPage";
import { getCategories } from "@/lib/content";

type Params = {
  category: string;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((category) => ({ category }));
}

export default async function CategoryIndexPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;

  return <CategoryPage category={category} />;
}
