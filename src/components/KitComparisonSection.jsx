import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, PackageCheck } from 'lucide-react';
import { PRODUCTS, formatBDT } from '../data/products';
import { useCart } from '../context/CartContext';

export default function KitComparisonSection({ title = 'রেডিমেড পার্সেল প্যাকেজিং কিট', subtitle }) {
  const kits = PRODUCTS.filter((p) => p.isKit);
  const { addItem } = useCart();
  const [addedKitId, setAddedKitId] = useState(null);

  const handleAddKit = (kit) => {
    const variant = kit.variants[0];
    if (!variant || variant.stock <= 0) return;
    addItem(kit.id, variant.id, 1);
    setAddedKitId(kit.id);
    setTimeout(() => setAddedKitId(null), 1600);
  };

  return (
    <section id="kits" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl mb-8 lg:mb-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20] mb-1.5">
          রেডিমেড কিট — ২৫, ৫০ ও ১০০ পার্সেল
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
          {title}
        </h2>
        <p className="mt-2 text-base text-[#56655F] leading-relaxed">
          {subtitle ||
            'দৈনন্দিন অর্ডার ভলিউম অনুযায়ী আলাদা আলাদা ব্যাগ, টেপ, লেবেল ও সুরক্ষার হিসাব ঝামেলা ছাড়া এক কিটেই সাজানো।'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {kits.map((kit) => {
          const variant = kit.variants[0];
          const isFeatured = kit.kitFeatured;
          const isAdded = addedKitId === kit.id;

          return (
            <article
              key={kit.id}
              className={`flex flex-col rounded-2xl bg-white overflow-hidden transition-shadow ${
                isFeatured
                  ? 'border-2 border-[#153B32] shadow-md lg:-my-2'
                  : 'border border-[#E2DACB]'
              }`}
            >
              {/* Top label for the visually prominent middle 50-parcel option */}
              <div
                className={`px-5 py-2.5 text-sm font-medium flex items-center justify-between ${
                  isFeatured
                    ? 'bg-[#153B32] text-[#FAF7F0]'
                    : 'bg-[#FAF7F0] text-[#56655F] border-b border-[#E2DACB]'
                }`}
              >
                <span className="font-num font-semibold">
                  {kit.kitParcelCount} পার্সেল কিট
                </span>
                {isFeatured ? (
                  <span className="text-xs font-medium text-[#E8D7BD]">
                    নিয়মিত সেলারের পছন্দ
                  </span>
                ) : (
                  <span className="text-xs">স্ট্যান্ডার্ড সেট</span>
                )}
              </div>

              <Link
                to={`/product/${kit.slug}`}
                className="block aspect-[4/3] bg-[#FAF7F0] overflow-hidden border-b border-[#E2DACB]/70"
              >
                <img
                  src={kit.images[0]}
                  alt={kit.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="space-y-1.5">
                  <Link
                    to={`/product/${kit.slug}`}
                    className="block text-xl font-bold text-[#153B32] leading-[1.35] hover:text-[#A63F20] transition-colors"
                  >
                    {kit.name}
                  </Link>
                  <p className="text-sm text-[#56655F] leading-relaxed">
                    {kit.shortDesc}
                  </p>
                </div>

                {/* Price & Cost per Parcel */}
                <div className="mt-4 pb-4 border-b border-[#E2DACB] flex items-baseline justify-between gap-3">
                  <div>
                    <span className="font-num text-2xl sm:text-[28px] font-bold text-[#153B32]">
                      {formatBDT(variant.price)}
                    </span>
                    <span className="ml-2 text-sm text-[#56655F]">সম্পূর্ণ কিট</span>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-md bg-[#E8D7BD]/55 px-2.5 py-1 text-sm font-medium text-[#153B32] font-num">
                      প্রতি পার্সেল ~৳{kit.approxCostPerParcel}
                    </span>
                  </div>
                </div>

                {/* Included Items & Bag Size Breakdown */}
                <div className="mt-4 flex-1">
                  <p className="text-sm font-semibold text-[#153B32] mb-2.5 flex items-center gap-1.5">
                    <PackageCheck className="h-4 w-4 text-[#A63F20]" />
                    <span>কিটে যা থাকছে:</span>
                  </p>
                  <ul className="space-y-2 text-sm text-[#1F2925]">
                    {kit.kitBreakdown.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start justify-between gap-2 border-b border-dashed border-[#E2DACB]/80 pb-1.5 last:border-b-0"
                      >
                        <span className="text-[#1F2925]">{item.label}</span>
                        <span className="font-num font-semibold text-[#153B32] shrink-0">
                          {item.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleAddKit(kit)}
                    disabled={variant.stock <= 0}
                    className={`w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-[15px] font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                      isAdded
                        ? 'bg-[#153B32] text-white'
                        : 'bg-[#A63F20] text-white hover:bg-[#8C3318]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>কিট কার্টে যোগ হয়েছে</span>
                      </>
                    ) : (
                      <span>কার্টে যোগ করুন — {formatBDT(variant.price)}</span>
                    )}
                  </button>

                  <Link
                    to={`/product/${kit.slug}`}
                    className="w-full inline-flex items-center justify-center h-10 px-4 rounded-lg border border-[#D8CFBE] text-sm font-medium text-[#153B32] hover:bg-[#FAF7F0] transition-colors"
                  >
                    বিস্তারিত দেখুন ও তুলনা করুন
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
