import { notFound } from "next/navigation";
import { categoriesMock } from "@/data/mockCategories";
import CategoryHero from "@/components/category/CategoryHero";
import CreationProcess from "@/components/category/CreationProcess";
import FeaturedPaintings from "@/components/category/FeaturedPaintings";
import OrderCTA from "@/components/category/OrderCTA";

// Note: In Next.js 15, `params` in Page component is not wrapped in a promise if accessed synchronously, 
// but it is recommended to await it if the API has changed. As of 15, we await `params`.
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  // @ts-ignore - Temporary mock ignoring complex type lookup
  const categoryData = categoriesMock[slug as keyof typeof categoriesMock] || null;

  if (!categoryData) {
    notFound();
  }

  return (
    <>
      <CategoryHero 
        title={categoryData.name}
        description={categoryData.longDescription}
        image={categoryData.heroImage}
      />
      <CreationProcess steps={categoryData.creationProcess} />
      <FeaturedPaintings paintings={categoryData.paintings} />
      <OrderCTA />
    </>
  );
}
