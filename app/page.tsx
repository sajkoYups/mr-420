import Navigation from './components/Navigation';
import HeroCarousel from './components/HeroCarousel';
import ProductGrid from './components/ProductGrid';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <main className="pt-16">
        <HeroCarousel />
        <ProductGrid />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
