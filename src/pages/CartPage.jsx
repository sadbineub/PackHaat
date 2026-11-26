import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProductById, getVariantById, formatBDT } from '../data/products';
import { DELIVERY_ZONES } from '../config/storeConfig';

export default function CartPage() {
  const { cartItems, updateQuantity, removeItem, clearCart } = useCart();
  const [selectedZoneId, setSelectedZoneId] = useState(DELIVERY_ZONES[0].id);

  const enrichedItems = cartItems
    .map((item) => {
      const product = getProductById(item.productId);
      const variant = getVariantById(product, item.variantId);
      if (!product || !variant) return null;
      return {
        ...item,
        product,
        variant,
        lineTotal: variant.price * item.quantity,
      };
    })
    .filter(Boolean);

  const subtotal = enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) || DELIVERY_ZONES[0];
  const deliveryFee = enrichedItems.length > 0 ? selectedZone.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  if (enrichedItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-5">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8D7BD]/60 text-[#153B32]">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
          আপনার কার্ট এখনো খালি
        </h1>
        <p className="text-base text-[#56655F] max-w-md mx-auto">
          রেডিমেড প্যাকিং কিট বা আলাদা পলি ব্যাগ, বক্স, টেপ ও লেবেল কার্টে যোগ করে অর্ডার শুরু করুন।
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center h-12 px-6 rounded-lg bg-[#A63F20] text-white text-base font-semibold hover:bg-[#8C3318]"
          >
            পণ্য দেখুন
          </Link>
          <Link
            to="/orders"
            className="inline-flex items-center justify-center h-12 px-6 rounded-lg border border-[#153B32] text-[#153B32] text-base font-semibold hover:bg-white"
          >
            আগের অর্ডার থেকে রি-অর্ডার করুন
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
          আপনার শপিং কার্ট
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm font-medium text-[#A63F20] hover:underline cursor-pointer"
        >
          পুরো কার্ট খালি করুন
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {enrichedItems.map((item) => (
            <article
              key={`${item.productId}::${item.variantId}`}
              className="flex flex-col sm:flex-row gap-4 rounded-xl border border-[#E2DACB] bg-white p-4 sm:p-5"
            >
              <Link
                to={`/product/${item.product.slug}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E2DACB] bg-[#FAF7F0]"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.imageAlt}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/product/${item.product.slug}`}
                      className="text-lg font-bold text-[#153B32] hover:text-[#A63F20]"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-[#56655F] font-num mt-0.5">
                      সাইজ: {item.variant.sizeLabel} • {item.variant.packUnitLabel}
                    </p>
                    <p className="text-sm text-[#56655F] font-num">
                      প্যাক মূল্য: {formatBDT(item.variant.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`${item.product.name} (${item.variant.sizeLabel}) সরান`}
                    onClick={() => removeItem(item.productId, item.variantId)}
                    className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-[#56655F] hover:bg-[#FAF7F0] hover:text-[#A63F20] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E2DACB]/70">
                  <div className="inline-flex items-center rounded-lg border border-[#D8CFBE] bg-[#FAF7F0]/60 h-10">
                    <button
                      type="button"
                      aria-label="পরিমাণ কমান"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantId,
                          item.quantity - 1
                        )
                      }
                      className="h-10 w-10 inline-flex items-center justify-center text-[#153B32] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-num w-10 text-center text-sm font-bold text-[#153B32]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="পরিমাণ বাড়ান"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantId,
                          item.quantity + 1
                        )
                      }
                      className="h-10 w-10 inline-flex items-center justify-center text-[#153B32] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="font-num text-lg font-bold text-[#153B32]">
                      {formatBDT(item.lineTotal)}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Cart Summary */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-6 space-y-5 sticky top-28">
          <h2 className="text-xl font-bold text-[#153B32]">অর্ডার সারাংশ</h2>

          <div>
            <label
              htmlFor="cart-delivery-zone"
              className="block text-sm font-semibold text-[#153B32] mb-1.5"
            >
              নমুনা ডেলিভারি এলাকা
            </label>
            <select
              id="cart-delivery-zone"
              value={selectedZoneId}
              onChange={(e) => setSelectedZoneId(e.target.value)}
              className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-[#FAF7F0]/50 px-3 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
            >
              {DELIVERY_ZONES.map((zone) => (
                <option key={zone.id} value={zone.id}>
                  {zone.label} — {formatBDT(zone.fee)}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[#56655F]">{selectedZone.etaText}</p>
          </div>

          <dl className="space-y-2.5 text-[15px] pt-2 border-t border-[#E2DACB]">
            <div className="flex items-center justify-between">
              <dt className="text-[#56655F]">সাবটোটাল</dt>
              <dd className="font-num font-semibold text-[#153B32]">
                {formatBDT(subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#56655F]">নমুনা ডেলিভারি ফি</dt>
              <dd className="font-num font-semibold text-[#153B32]">
                {formatBDT(deliveryFee)}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#E2DACB] text-lg font-bold">
              <dt className="text-[#153B32]">সর্বমোট</dt>
              <dd className="font-num text-[#153B32]">{formatBDT(grandTotal)}</dd>
            </div>
          </dl>

          <Link
            to={`/checkout?zone=${encodeURIComponent(selectedZoneId)}`}
            className="w-full inline-flex items-center justify-center gap-2 h-12 px-5 rounded-lg bg-[#A63F20] text-white text-base font-semibold hover:bg-[#8C3318] transition-colors"
          >
            <span>ডেমো চেকআউটে যান</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <p className="text-xs text-[#56655F] leading-relaxed">
            দ্রষ্টব্য: এটি ফ্রন্টএন্ড ডেমো চেকআউট। কার্টের তথ্য ব্রাউজারের localStorage-এ সংরক্ষিত থাকে।
          </p>
        </aside>
      </div>
    </div>
  );
}
