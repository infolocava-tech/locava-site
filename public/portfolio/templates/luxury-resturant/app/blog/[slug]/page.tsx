import Navigation from '@/components/Navigation';
import BlogArticle from '@/components/BlogArticle';
import Reservation from '@/components/Reservation';
import Footer from '@/components/Footer';

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  return (
    <main className="relative w-full bg-primary-bg">
      <Navigation />
      <BlogArticle slug={params.slug} />
      <Reservation />
      <Footer />
    </main>
  );
}

