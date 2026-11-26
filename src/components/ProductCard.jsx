import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShoppingBag } from 'lucide-react';
import { formatBDT } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, eager = false }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const firstAvailableVariant =
    product.variants.find((v) => v.stock > 0) || product.variants[0];
  const hasAnyStock = product.variants.some((v) => v.stock > 0);
  const unitPrice = firstAvailableVariant
    ? (firstAvailableVariant.price / firstAvailableVariant.packQuantity).toFixed(1)
    : null;

  const handleQuickAdd = () => {
    if (!firstAvailableVariant || firstAvailableVariant.stock <= 0) return;
    addItem(product.id, firstAvailableVariant.id, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article className="group flex flex-col rounded-xl border border-[#E2DACB] bg-white overflow-hidden transition-shadow duration-200 hover:shadow-md">
      <Link
        to={`/product/${product.slug}`}
        className="block relative aspect-square bg-[#FAF7F0] overflow-hidden"
      >
        <img
          src={product.images[0]}
          alt={product.imageAlt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex-1 space-y-1.5">
          <Link
            to={`/product/${product.slug}`}
            className="block text-[17px] font-semibold text-[#153B32] leading-[1.4] hover:text-[#A63F20] transition-colors"
          >
            {product.name}
          </Link>

          <p className="text-sm text-[#56655F] font-num">
            সাইজ: {firstAvailableVariant?.sizeLabel || product.dimensionsSummary}
          </p>

          <p className="text-sm text-[#56655F]">
            প্যাক: {firstAvailableVariant?.packUnitLabel}
          </p>
        </div>

        {/* Price Hierarchy: Total Pack Price stronger than Unit Price */}
        <div className="mt-4 pt-3.5 border-t border-[#E2DACB]/80 flex items-baseline justify-between gap-2">
          <div>
            <span className="font-num text-xl font-bold text-[#153B32]">
              {formatBDT(firstAvailableVariant?.price || 0)}
            </span>
            {unitPrice && (
              <span className="block text-sm text-[#56655F] font-num">
                প্রতি {product.unitLabel} ~৳{unitPrice}
              </span>
            )}
          </div>

          <span
            className={`text-xs font-medium ${
              hasAnyStock ? 'text-[#153B32]' : 'text-[#A63F20]'
            }`}
          >
            {hasAnyStock ? 'স্টকে আছে' : 'স্টক শেষ'}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            disabled={!hasAnyStock}
            onClick={handleQuickAdd}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-lg text-sm font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              justAdded
                ? 'bg-[#153B32] text-white'
                : 'bg-[#A63F20] text-white hover:bg-[#8C3318]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>কার্টে যোগ হয়েছে</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>কার্টে যোগ করুন</span>
              </>
            )}
          </button>

          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center justify-center h-11 px-3 rounded-lg border border-[#D8CFBE] text-sm font-medium text-[#153B32] hover:bg-[#FAF7F0] transition-colors"
          >
            বিস্তারিত
          </Link>
        </div>
      </div>
    </article>
  );
}
