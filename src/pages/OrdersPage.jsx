import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RotateCcw, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProductById, getVariantById, formatBDT } from '../data/products';

export default function OrdersPage() {
  const { demoOrders, addItem } = useCart();
  const navigate = useNavigate();
  const [reorderedId, setReorderedId] = useState(null);

  const handleReorder = (order) => {
    let addedAny = false;
    order.items.forEach((entry) => {
      const product = getProductById(entry.productId);
      const variant = getVariantById(product, entry.variantId);
      if (product && variant && variant.stock > 0) {
        addItem(product.id, variant.id, entry.quantity);
        addedAny = true;
      }
    });

    if (addedAny) {
      setReorderedId(order.id);
      setTimeout(() => {
        navigate('/cart');
      }, 650);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="mb-8 space-y-2">
        <span className="inline-block rounded bg-[#E8D7BD] px-2.5 py-0.5 text-xs font-bold text-[#153B32]">
          স্থানীয় ডেমো অর্ডার ইতিহাস
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
          আগের অর্ডার ও দ্রুত রি-অর্ডার
        </h1>
        <p className="text-base text-[#56655F]">
          আপনার আগের অর্ডারের স্টকে থাকা প্যাকেজিং আইটেমগুলো এক ক্লিকেই কার্টে ফিরিয়ে আনুন। এখানে কেবল অর্ডার রেফারেন্স ও পণ্যের তালিকা সংরক্ষিত থাকে।
        </p>
      </div>

      <div className="space-y-5">
        {demoOrders.map((order) => {
          const resolvedItems = order.items
            .map((entry) => {
              const product = getProductById(entry.productId);
              const variant = getVariantById(product, entry.variantId);
              if (!product || !variant) return null;
              return { ...entry, product, variant };
            })
            .filter(Boolean);

          const subtotal = resolvedItems.reduce(
            (sum, i) => sum + i.variant.price * i.quantity,
            0
          );
          const hasAvailableItems = resolvedItems.some((i) => i.variant.stock > 0);
          const isDone = reorderedId === order.id;

          return (
            <article
              key={order.id}
              className="rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2DACB]">
                <div>
                  <p className="font-num text-lg font-bold text-[#153B32]">
                    অর্ডার #{order.id}
                  </p>
                  <p className="text-sm text-[#56655F]">
                    {order.dateLabel} • {order.zoneLabel}
                  </p>
                </div>
                <span className="rounded-md bg-[#FAF7F0] border border-[#E2DACB] px-3 py-1 text-xs font-semibold text-[#153B32]">
                  {order.statusLabel}
                </span>
              </div>

              <ul className="divide-y divide-[#E2DACB]/70 text-sm">
                {resolvedItems.map((entry) => (
                  <li
                    key={`${entry.productId}::${entry.variantId}`}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <Link
                        to={`/product/${entry.product.slug}`}
                        className="font-semibold text-[#153B32] hover:text-[#A63F20]"
                      >
                        {entry.product.name}
                      </Link>
                      <p className="text-xs text-[#56655F] font-num">
                        {entry.variant.sizeLabel} • {entry.variant.packUnitLabel} × {entry.quantity}
                        {entry.variant.stock <= 0 && (
                          <span className="ml-2 text-[#A63F20] font-semibold">
                            (বর্তমানে স্টক নেই)
                          </span>
                        )}
                      </p>
                    </div>
                    <span className="font-num font-bold text-[#153B32]">
                      {formatBDT(entry.variant.price * entry.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#E2DACB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-[#56655F] font-num">
                  পণ্যের মূল্য: <strong className="text-[#153B32]">{formatBDT(subtotal)}</strong>{' '}
                  + ডেলিভারি {formatBDT(order.deliveryFee)}
                </p>

                <button
                  type="button"
                  disabled={!hasAvailableItems}
                  onClick={() => handleReorder(order)}
                  className={`inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                    isDone
                      ? 'bg-[#153B32] text-white'
                      : 'bg-[#A63F20] text-white hover:bg-[#8C3318]'
                  }`}
                >
                  {isDone ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>কার্টে যোগ হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-4 w-4" />
                      <span>আবার অর্ডার করুন</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
