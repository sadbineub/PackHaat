import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, RotateCcw, FileSpreadsheet } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { totalCount } = useCart();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DACB] bg-[#FAF7F0]/95 backdrop-blur-sm">
      {/* Main Header Row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Compact Brand Logo */}
          <Link
            to="/"
            aria-label="PackHaat প্যাকহাট হোমপেজ"
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-[#A63F20]"
          >
            <BrandLogo variant="dark" showBangla />
          </Link>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-md mx-4"
            role="search"
            aria-label="পণ্য খুঁজুন"
          >
            <div className="relative w-full">
              <label htmlFor="header-search-desktop" className="sr-only">
                পণ্য খুঁজুন
              </label>
              <input
                id="header-search-desktop"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="পলি ব্যাগ, মেইলার বক্স, টেপ বা কিট খুঁজুন..."
                className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-white pl-4 pr-11 text-[15px] text-[#1F2925] placeholder:text-[#56655F]/80 focus:border-[#153B32] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="খুঁজুন"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#153B32] hover:bg-[#E8D7BD]/50 transition-colors"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Quick Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              to="/bulk-quote"
              className="hidden lg:inline-flex items-center gap-1.5 h-10 px-3 rounded-lg text-sm font-medium text-[#153B32] hover:bg-[#E8D7BD]/50 transition-colors"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#A63F20]" />
              <span>বাল্ক কোটেশন</span>
            </Link>

            <Link
              to="/orders"
              className="inline-flex items-center gap-1.5 h-11 px-2.5 sm:px-3 rounded-lg text-sm font-medium text-[#153B32] hover:bg-[#E8D7BD]/50 transition-colors"
              title="আগের অর্ডার ও রি-অর্ডার"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">রি-অর্ডার</span>
            </Link>

            <Link
              to="/cart"
              aria-label={`কার্ট দেখুন, মোট ${totalCount}টি আইটেম`}
              className="relative inline-flex items-center gap-2 h-11 px-3.5 rounded-lg bg-[#153B32] text-white text-sm font-medium hover:bg-[#0F2D26] transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">কার্ট</span>
              <span
                data-testid="cart-badge"
                className="font-num inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-full bg-[#A63F20] px-1.5 text-xs font-semibold text-white"
              >
                {totalCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar (Always visible & easy to reach on mobile) */}
        <form
          onSubmit={handleSearchSubmit}
          className="pb-3 md:hidden"
          role="search"
          aria-label="মোবাইল সার্চ"
        >
          <div className="relative w-full">
            <label htmlFor="header-search-mobile" className="sr-only">
              পণ্য খুঁজুন
            </label>
            <input
              id="header-search-mobile"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="পলি ব্যাগ, বক্স, টেপ বা কিট খুঁজুন..."
              className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-white pl-3.5 pr-11 text-[15px] text-[#1F2925] placeholder:text-[#56655F]/80 focus:border-[#153B32] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="সার্চ করুন"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#153B32]"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Category Navigation Bar (Scrolls horizontally inside its own container on mobile) */}
      <nav
        aria-label="ক্যাটাগরি নেভিগেশন"
        className="border-t border-[#E2DACB]/80 bg-white/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="nav-scroll flex items-center gap-1 overflow-x-auto whitespace-nowrap py-1.5 -mx-1 px-1">
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `inline-flex items-center h-9 px-3 rounded-md text-sm font-medium shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#153B32] text-white'
                    : 'text-[#1F2925] hover:bg-[#E8D7BD]/50 hover:text-[#153B32]'
                }`
              }
            >
              সব পণ্য
            </NavLink>

            {CATEGORIES.map((cat) => (
              <NavLink
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className={({ isActive }) =>
                  `inline-flex items-center h-9 px-3 rounded-md text-sm font-medium shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#153B32] text-white'
                      : 'text-[#1F2925] hover:bg-[#E8D7BD]/50 hover:text-[#153B32]'
                  }`
                }
              >
                {cat.shortName}
              </NavLink>
            ))}

            <NavLink
              to="/size-guide"
              className={({ isActive }) =>
                `inline-flex items-center h-9 px-3 rounded-md text-sm font-medium shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#153B32] text-white'
                    : 'text-[#56655F] hover:bg-[#E8D7BD]/50 hover:text-[#153B32]'
                }`
              }
            >
              সাইজ গাইড
            </NavLink>

            <NavLink
              to="/bulk-quote"
              className={({ isActive }) =>
                `lg:hidden inline-flex items-center h-9 px-3 rounded-md text-sm font-medium shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#A63F20] text-white'
                    : 'text-[#A63F20] hover:bg-[#E8D7BD]/50'
                }`
              }
            >
              বাল্ক কোটেশন
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
