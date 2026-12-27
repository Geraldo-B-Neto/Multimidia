import { useEffect, useMemo, useState } from 'react';
import { BentoHighlights } from '../components/BentoHighlights';
import { BioSection } from '../components/BioSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { ShowcaseGrid } from '../components/ShowcaseGrid';
import { StorefrontSection } from '../components/StorefrontSection';
import { PRODUCTS, STORE_INFO } from '../data/products';
import { CatalogFilterSlug, Product } from '../types';

interface HomePageProps {
  cartCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: Product) => void;
}

export function HomePage({ cartCount, onOpenCart, onAddToCart }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CatalogFilterSlug | null>(null);

  useEffect(() => {
    document.title = `${STORE_INFO.fullName} — Acessórios, Utilidades e Presentes em ${STORE_INFO.city}`;
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (selectedCategory && !product.tags.includes(selectedCategory)) {
        return false;
      }
      if (query) {
        const haystack = `${product.name} ${product.shortDescription} ${product.tags.join(' ')}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <HeroSection cartCount={cartCount} onOpenCart={onOpenCart} />

      <main>
        <StorefrontSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          cartCount={cartCount}
          onOpenCart={onOpenCart}
        />

        <ShowcaseGrid
          products={filteredProducts}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onResetFilters={handleResetFilters}
          onAddToCart={onAddToCart}
        />

        <BentoHighlights />

        <BioSection />

        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
