import { Gallery } from "@/components/home/Gallery";

type GalleryPageProps = {
  searchParams: Promise<{
    page?: string | string[];
  }>;
};

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const params = await searchParams;
  const pageValue = Array.isArray(params.page) ? params.page[0] : params.page;
  const currentPage = Number(pageValue);

  return (
    <div className="pt-32 sm:pt-36 lg:pt-40">
      <Gallery
        showAll
        currentPage={Number.isInteger(currentPage) ? currentPage : 1}
      />
    </div>
  );
}
