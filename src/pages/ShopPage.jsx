import React, { useMemo, useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS, getCategoryBySlug } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') || '';
  const [searchText, setSearchText] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(slug || 'all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedPackQty, setSelectedPackQty] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL params when navigating between /shop and /category/:slug or searching from header
  useEffect(() => {
    setSelectedCategory(slug || 'all');
  }, [slug]);

  useEffect(() => {
    setSearchText(searchParams.get('q') || '');
  }, [searchParams]);

  const activeCategoryObj =
    selectedCategory !== 'all' ? getCategoryBySlug(selectedCategory) : null;

  // Derive available sizes and pack quantities cleanly from catalog
  const allSizes = useMemo(() => {
    const set = new Set();
    PRODUCTS.forEach((p) => p.variants.forEach((v) => set.add(v.sizeLabel)));
    return Array.from(set);
  }, []);

  const allPackQtys = useMemo(() => {
    const set = new Set();
    PRODUCTS.forEach((p) => p.variants.forEach((v) => set.add(v.packQuantity)));
    return Array.from(set).sort((a, b) => a - b);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      if (q) {
        const haystack = [
          product.name,
          product.englishName,
          product.shortDesc,
          product.dimensionsSummary,
          product.material,
          ...product.variants.map((v) => v.sizeLabel),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (
        selectedSize !== 'all' &&
        !product.variants.some((v) => v.sizeLabel === selectedSize)
      ) {
        return false;
      }

      if (
        selectedPackQty !== 'all' &&
        !product.variants.some((v) => String(v.packQuantity) === selectedPackQty)
      ) {
        return false;
      }

      return true;
    });

    const getBasePrice = (p) => p.variants[0]?.price || 0;
    const getUnitPrice = (p) => {
      const v = p.variants[0];
      return v ? v.price / v.packQuantity : 0;
    };

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getBasePrice(a) - getBasePrice(b));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => getBasePrice(b) - getBasePrice(a));
    }
    if (sortBy === 'unit-asc') {
      return [...list].sort((a, b) => getUnitPrice(a) - getUnitPrice(b));
    }
    return list;
  }, [searchText, selectedCategory, selectedSize, selectedPackQty, sortBy]);

  const hasActiveFilters =
    searchText.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedSize !== 'all' ||
    selectedPackQty !== 'all';

  const clearAllFilters = () => {
    setSearchText('');
    setSelectedCategory('all');
    setSelectedSize('all');
    setSelectedPackQty('all');
    setSortBy('featured');
    if (searchParams.has('q')) {
      setSearchParams({});
    }
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-semibold text-[#153B32] mb-2.5">ক্যাটাগরি</h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#153B32] text-white'
                : 'text-[#1F2925] hover:bg-[#E8D7BD]/50'
            }`}
          >
            সব পণ্য ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                  selectedCategory === cat.slug
                    ? 'bg-[#153B32] text-white'
                    : 'text-[#1F2925] hover:bg-[#E8D7BD]/50'
                }`}
              >
                <span>{cat.name}</span>
                <span className="font-num text-xs opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <label
          htmlFor="filter-size-select"
          className="block text-sm font-semibold text-[#153B32] mb-2"
        >
          সাইজ / মাপ
        </label>
        <select
          id="filter-size-select"
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-white px-3 text-sm text-[#1F2925] font-num focus:border-[#153B32] focus:outline-none"
        >
          <option value="all">সব সাইজ</option>
          {allSizes.map((sz) => (
            <option key={sz} value={sz}>
              {sz}
            </option>
          ))}
        </select>
      </div>

      {/* Units per Pack Filter */}
      <div>
        <label
          htmlFor="filter-pack-select"
          className="block text-sm font-semibold text-[#153B32] mb-2"
        >
          প্রতি প্যাকে পরিমাণ (Units per pack)
        </label>
        <select
          id="filter-pack-select"
          value={selectedPackQty}
          onChange={(e) => setSelectedPackQty(e.target.value)}
          className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-white px-3 text-sm text-[#1F2925] font-num focus:border-[#153B32] focus:outline-none"
        >
          <option value="all">যেকোনো প্যাক</option>
          {allPackQtys.map((qty) => (
            <option key={qty} value={String(qty)}>
              {qty} পিস / ইউনিট
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full h-11 rounded-lg border border-[#A63F20] text-sm font-semibold text-[#A63F20] hover:bg-[#A63F20] hover:text-white transition-colors cursor-pointer"
        >
          সব ফিল্টার মুছুন
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Page Title & Breadcrumb */}
      <div className="mb-6 sm:mb-8">
        <div className="text-sm text-[#56655F] mb-2 flex items-center gap-2">
          <Link to="/" className="hover:text-[#153B32]">
            হোম
          </Link>
          <span>/</span>
          <span className="text-[#153B32] font-medium">
            {activeCategoryObj ? activeCategoryObj.name : 'সব প্যাকিং পণ্য'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
          {activeCategoryObj ? activeCategoryObj.name : 'সব প্যাকেজিং সাপ্লাই ও কিট'}
        </h1>
        <p className="mt-1.5 text-base text-[#56655F]">
          {activeCategoryObj
            ? activeCategoryObj.description
            : 'কুরিয়ার পলি ব্যাগ, ক্রাফট মেইলার বক্স, কার্টন, বাবল র‍্যাপ, টেপ, লেবেল ও রেডিমেড কিট।'}
        </p>
        <p className="mt-1.5 text-sm text-[#56655F]">ডেমো ক্যাটালগ। দাম ও স্টক নমুনা হিসেবে দেখানো হচ্ছে।</p>
      </div>

      {/* Top Toolbar: Search + Mobile Filter Trigger + Sort */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E2DACB] bg-white p-3.5">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="shop-inline-search" className="sr-only">
            পণ্যের নাম বা সাইজ দিয়ে খুঁজুন
          </label>
          <Search className="h-4 w-4 text-[#56655F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="shop-inline-search"
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="নাম, সাইজ (যেমন 10x14) বা উপাদান লিখে খুঁজুন..."
            className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-[#FAF7F0]/50 pl-10 pr-3 text-sm text-[#1F2925] placeholder:text-[#56655F]/80 focus:border-[#153B32] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 justify-between sm:justify-end">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 h-11 px-3.5 rounded-lg border border-[#D8CFBE] bg-[#FAF7F0] text-sm font-medium text-[#153B32] cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>ফিল্টার</span>
          </button>

          <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial justify-end">
            <label htmlFor="shop-sort-select" className="text-sm text-[#56655F] shrink-0">
              সাজান:
            </label>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 min-w-0 max-w-full rounded-lg border border-[#D8CFBE] bg-white px-2.5 sm:px-3 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
            >
              <option value="featured">প্রাধান্য অনুযায়ী</option>
              <option value="price-asc">প্যাক মূল্য: কম থেকে বেশি</option>
              <option value="price-desc">প্যাক মূল্য: বেশি থেকে কম</option>
              <option value="unit-asc">ইউনিট মূল্য: কম থেকে বেশি</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Layout: Desktop Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside
          aria-label="পণ্য ফিল্টার"
          className="hidden lg:block lg:col-span-3 rounded-xl border border-[#E2DACB] bg-white p-5 sticky top-28"
        >
          {renderFilterControls()}
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[#56655F]">
            <p className="font-num">
              মোট <strong className="text-[#153B32]">{filteredProducts.length}</strong>টি পণ্য পাওয়া গেছে
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-sm font-semibold text-[#A63F20] hover:underline cursor-pointer"
              >
                ফিল্টার রিসেট করুন
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} eager={idx < 3} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E2DACB] bg-white p-8 sm:p-12 text-center space-y-4">
              <h2 className="text-xl font-bold text-[#153B32]">
                এই শর্তে কোনো পণ্য পাওয়া যায়নি
              </h2>
              <p className="text-base text-[#56655F] max-w-md mx-auto">
                সার্চ শব্দ পরিবর্তন করে দেখুন অথবা ফিল্টার পরিষ্কার করে সব প্যাকেজিং পণ্য দেখুন।
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#A63F20] text-white text-sm font-semibold hover:bg-[#8C3318] transition-colors cursor-pointer"
                >
                  সব ফিল্টার মুছুন
                </button>
                <Link
                  to="/bulk-quote"
                  className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-[#153B32] text-sm font-semibold text-[#153B32] hover:bg-[#FAF7F0]"
                >
                  কাস্টম সাইজের কোটেশন নিন
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="মোবাইল ফিল্টার"
        >
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative ml-auto h-full w-full max-w-xs bg-[#FAF7F0] p-5 overflow-y-auto shadow-xl flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E2DACB]">
              <h2 className="text-lg font-bold text-[#153B32]">পণ্য ফিল্টার</h2>
              <button
                type="button"
                aria-label="ফিল্টার বন্ধ করুন"
                onClick={() => setMobileFilterOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8CFBE] bg-white text-[#153B32]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1">{renderFilterControls()}</div>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full h-11 rounded-lg bg-[#153B32] text-white text-sm font-semibold"
            >
              ফলাফল দেখুন ({filteredProducts.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
