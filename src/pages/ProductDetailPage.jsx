import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  PackageCheck,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import {
  getProductBySlug,
  getCategoryBySlug,
  PRODUCTS,
  formatBDT,
} from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const { addItem } = useCart();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImageIdx(0);
      const available =
        product.variants.find((v) => v.stock > 0) || product.variants[0];
      setSelectedVariantId(available?.id || '');
      setQuantity(1);
      setAddedFeedback(false);
    }
  }, [slug, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#153B32]">পণ্যটি খুঁজে পাওয়া যায়নি</h1>
        <p className="text-base text-[#56655F]">
          আপনি যে পণ্যটি খুঁজছেন তা এই মুহূর্তে ক্যাটালগে নেই।
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#A63F20] text-white text-sm font-semibold"
        >
          সব পণ্য দেখুন
        </Link>
      </div>
    );
  }

  const category = getCategoryBySlug(product.category);
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const isOutOfStock = !activeVariant || activeVariant.stock <= 0;
  const totalPrice = (activeVariant?.price || 0) * quantity;
  const unitPrice = activeVariant
    ? (activeVariant.price / activeVariant.packQuantity).toFixed(1)
    : '0';

  const kitsToCompare = product.isKit ? PRODUCTS.filter((p) => p.isKit) : [];

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem(product.id, activeVariant.id, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="ব্রেডক্রাম্ব" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#56655F]">
        <Link to="/" className="hover:text-[#153B32]">
          হোম
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-[#153B32]">
          সব পণ্য
        </Link>
        {category && (
          <>
            <span>/</span>
            <Link to={`/category/${category.slug}`} className="hover:text-[#153B32]">
              {category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-[#153B32] font-medium">{product.name}</span>
      </nav>

      {/* Main Two-Column Product Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Clean Image Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="overflow-hidden rounded-2xl border border-[#E2DACB] bg-[#FAF7F0] aspect-square">
            <img
              src={product.images[activeImageIdx] || product.images[0]}
              alt={product.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.images.map((imgSrc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`ছবি ${idx + 1} দেখুন`}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FAF7F0] transition-all cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#153B32]'
                      : 'border-[#E2DACB] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} ভিউ ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info, Variants & Add to Cart */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            {category && (
              <Link
                to={`/category/${category.slug}`}
                className="inline-block text-sm font-semibold text-[#A63F20] hover:underline"
              >
                {category.name}
              </Link>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
              {product.name}
            </h1>
            <p className="text-sm font-sans text-[#56655F]">{product.englishName}</p>
            <p className="text-base text-[#1F2925] leading-relaxed pt-1">
              {product.shortDesc}
            </p>
          </div>

          {/* Demo Price & Stock */}
          <div className="rounded-xl border border-[#E2DACB] bg-white p-4 sm:p-5 space-y-2">
            <p className="text-xs text-[#56655F]">দাম ও স্টক ডেমো তথ্য।</p>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span
                  data-testid="pdp-live-price"
                  className="font-num text-3xl font-bold text-[#153B32]"
                >
                  {formatBDT(totalPrice)}
                </span>
                <span className="ml-2 text-sm text-[#56655F]">
                  ({activeVariant?.packUnitLabel} × <span className="font-num">{quantity}</span>)
                </span>
              </div>

              <span
                className={`text-sm font-semibold ${
                  isOutOfStock ? 'text-[#A63F20]' : 'text-[#153B32]'
                }`}
              >
                {isOutOfStock
                  ? 'এই ভ্যারিয়েন্টের স্টক শেষ'
                  : `স্টকে আছে (${activeVariant.stock} প্যাক)`}
              </span>
            </div>

            <p className="text-sm text-[#56655F] font-num">
              প্যাকের মূল্য {formatBDT(activeVariant?.price || 0)} • প্রতি {product.unitLabel} প্রায় ৳{unitPrice}
            </p>
          </div>

          {/* Size & Pack Selector */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#153B32]">
              সাইজ ও প্যাক পরিমাণ নির্বাচন করুন:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.variants.map((variant) => {
                const isSelected = variant.id === activeVariant?.id;
                const disabled = variant.stock <= 0;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-xl border p-3.5 transition-all ${
                      disabled
                        ? 'border-[#E2DACB] bg-[#FAF7F0] opacity-55 cursor-not-allowed'
                        : isSelected
                        ? 'border-2 border-[#153B32] bg-[#E8D7BD]/30 cursor-pointer'
                        : 'border-[#D8CFBE] bg-white hover:border-[#153B32] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-num text-sm font-bold text-[#153B32]">
                        {variant.sizeLabel}
                      </span>
                      <span className="font-num text-sm font-bold text-[#153B32]">
                        {formatBDT(variant.price)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs text-[#56655F]">
                      <span>{variant.packUnitLabel}</span>
                      {disabled && (
                        <span className="text-[#A63F20] font-semibold">স্টক নেই</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Controls + Add to Cart */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <div className="inline-flex items-center justify-between sm:justify-start rounded-lg border border-[#D8CFBE] bg-white h-12 px-1">
              <button
                type="button"
                aria-label="পরিমাণ কমান"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-10 w-10 inline-flex items-center justify-center rounded-md text-[#153B32] hover:bg-[#FAF7F0] cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span
                data-testid="pdp-qty-value"
                className="font-num w-12 text-center text-base font-bold text-[#153B32]"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label="পরিমাণ বাড়ান"
                onClick={() =>
                  setQuantity((q) =>
                    Math.min(activeVariant?.stock || 99, q + 1)
                  )
                }
                disabled={isOutOfStock}
                className="h-10 w-10 inline-flex items-center justify-center rounded-md text-[#153B32] hover:bg-[#FAF7F0] cursor-pointer disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
              className={`flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg text-base font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                addedFeedback
                  ? 'bg-[#153B32] text-white'
                  : 'bg-[#A63F20] text-white hover:bg-[#8C3318]'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="h-5 w-5" />
                  <span>কার্টে যোগ হয়েছে</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" />
                  <span>কার্টে যোগ করুন — {formatBDT(totalPrice)}</span>
                </>
              )}
            </button>
          </div>

          {addedFeedback && (
            <div className="rounded-lg border border-[#153B32]/30 bg-[#153B32]/5 px-4 py-3 flex items-center justify-between gap-3 text-sm">
              <span className="text-[#153B32] font-medium">
                পণ্যটি কার্টে যুক্ত করা হয়েছে।
              </span>
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="font-semibold text-[#A63F20] hover:underline cursor-pointer"
              >
                কার্ট দেখুন →
              </button>
            </div>
          )}

          {/* Kit Contents Breakdown (if this product is a kit) */}
          {product.isKit && product.kitBreakdown && (
            <div className="rounded-xl border border-[#E2DACB] bg-[#FAF7F0] p-5 space-y-3">
              <h2 className="text-base font-bold text-[#153B32] flex items-center gap-2">
                <PackageCheck className="h-5 w-5 text-[#A63F20]" />
                <span>এই কিটের ভেতরে যা থাকছে</span>
              </h2>
              <ul className="space-y-2 text-sm">
                {product.kitBreakdown.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-3 border-b border-dashed border-[#D8CFBE] pb-1.5 last:border-b-0"
                  >
                    <span className="text-[#1F2925]">{item.label}</span>
                    <span className="font-num font-bold text-[#153B32]">
                      {item.qty}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Product Specifications: Material, Dimensions, Suggested Use */}
          <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-3 text-[15px]">
            <h2 className="text-base font-bold text-[#153B32]">পণ্যের বিবরণ</h2>
            <dl className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[#56655F] font-medium">উপাদান (Material)</dt>
                <dd className="sm:col-span-2 text-[#1F2925]">{product.material}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 border-t border-[#E2DACB]/70 pt-2">
                <dt className="text-[#56655F] font-medium">মাপ (Dimensions)</dt>
                <dd className="sm:col-span-2 text-[#1F2925] font-num">
                  {activeVariant?.sizeLabel || product.dimensionsSummary}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 border-t border-[#E2DACB]/70 pt-2">
                <dt className="text-[#56655F] font-medium">কোথায় ব্যবহার করবেন</dt>
                <dd className="sm:col-span-2 text-[#1F2925]">{product.suggestedUse}</dd>
              </div>
            </dl>
          </div>

          {/* Bulk Link Note */}
          <div className="rounded-xl bg-[#E8D7BD]/40 border border-[#D8C8AE] p-4 flex items-start gap-3 text-sm">
            <AlertCircle className="h-5 w-5 text-[#A63F20] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[#153B32] font-semibold">
                বেশি পরিমাণ বা কাস্টম লোগো প্রিন্ট দরকার?
              </p>
              <p className="text-[#56655F]">
                সরাসরি{' '}
                <Link
                  to="/bulk-quote"
                  className="font-semibold text-[#A63F20] underline underline-offset-2"
                >
                  বাল্ক ও কাস্টম প্রিন্ট কোটেশন ফর্ম
                </Link>{' '}
                থেকে অনুরোধ পাঠান।
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Kit Comparison Table when viewing any Kit product */}
      {product.isKit && kitsToCompare.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#E2DACB]">
          <h2 className="text-2xl font-bold text-[#153B32] mb-2">
            ২৫, ৫০ ও ১০০ পার্সেল কিটের তুলনা
          </h2>
          <p className="text-sm text-[#56655F] mb-6">
            আপনার মাসিক শিপমেন্ট সংখ্যা অনুযায়ী সঠিক কিটটি বেছে নিন।
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2DACB] bg-white">
            <table className="w-full min-w-[600px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#FAF7F0] border-b border-[#E2DACB]">
                  <th className="p-4 font-semibold text-[#153B32]">বৈশিষ্ট্য</th>
                  {kitsToCompare.map((k) => (
                    <th
                      key={k.id}
                      className={`p-4 font-bold ${
                        k.id === product.id
                          ? 'bg-[#E8D7BD]/45 text-[#153B32]'
                          : 'text-[#153B32]'
                      }`}
                    >
                      <Link to={`/product/${k.slug}`} className="hover:underline">
                        {k.kitParcelCount} পার্সেল কিট
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DACB]">
                <tr>
                  <td className="p-4 font-medium text-[#56655F]">মোট মূল্য</td>
                  {kitsToCompare.map((k) => (
                    <td
                      key={k.id}
                      className={`p-4 font-num font-bold text-base text-[#153B32] ${
                        k.id === product.id ? 'bg-[#E8D7BD]/25' : ''
                      }`}
                    >
                      {formatBDT(k.variants[0].price)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#56655F]">
                    প্রতি পার্সেল আনুমানিক খরচ
                  </td>
                  {kitsToCompare.map((k) => (
                    <td
                      key={k.id}
                      className={`p-4 font-num font-semibold text-[#1F2925] ${
                        k.id === product.id ? 'bg-[#E8D7BD]/25' : ''
                      }`}
                    >
                      ~৳{k.approxCostPerParcel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#56655F]">অন্তর্ভুক্ত সামগ্রী</td>
                  {kitsToCompare.map((k) => (
                    <td
                      key={k.id}
                      className={`p-4 align-top ${
                        k.id === product.id ? 'bg-[#E8D7BD]/25' : ''
                      }`}
                    >
                      <ul className="space-y-1 text-xs text-[#1F2925]">
                        {k.kitBreakdown.map((b) => (
                          <li key={b.label}>
                            {b.label}: <strong>{b.qty}</strong>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="mt-10">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#153B32] hover:text-[#A63F20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>সব পণ্যে ফিরে যান</span>
        </Link>
      </div>
    </div>
  );
}
