import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProductById, getVariantById, formatBDT } from '../data/products';
import { DELIVERY_ZONES, PAYMENT_OPTIONS } from '../config/storeConfig';

export default function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const { cartItems, clearCart, recordDemoOrder } = useCart();

  // Personal contact and address fields stay strictly in React memory (never persisted to localStorage)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('ঢাকা');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [zoneId, setZoneId] = useState(
    searchParams.get('zone') || DELIVERY_ZONES[0].id
  );
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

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
    DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];
  const deliveryFee = enrichedItems.length > 0 ? selectedZone.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'প্রাপকের নাম লিখুন।';
    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
      nextErrors.phone = 'সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন 017XXXXXXXX)।';
    }
    if (!district.trim()) nextErrors.district = 'জেলার নাম লিখুন।';
    if (!area.trim()) nextErrors.area = 'এলাকা বা উপজেলার নাম লিখুন।';
    if (!address.trim() || address.trim().length < 6) {
      nextErrors.address = 'বাসা, রাস্তা বা দোকানের পূর্ণ ঠিকানা লিখুন।';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || enrichedItems.length === 0) return;

    // Record only non-personal order reference & product IDs for local reorder feature
    const orderRecord = recordDemoOrder({
      zoneLabel: selectedZone.label,
      deliveryFee,
      items: enrichedItems,
    });

    setConfirmedOrder({
      orderId: orderRecord.id,
      zoneLabel: selectedZone.label,
      subtotal,
      deliveryFee,
      grandTotal,
      itemCount: enrichedItems.length,
      itemsSnapshot: enrichedItems,
    });

    clearCart();
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <div className="rounded-2xl border-2 border-[#153B32] bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-8 w-8 text-[#153B32] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="inline-block rounded bg-[#E8D7BD] px-2.5 py-0.5 text-xs font-bold text-[#153B32]">
                ডেমো অর্ডার কনফার্মেশন (Backend Pending)
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
                ডেমো সারাংশ এই ব্রাউজারে সংরক্ষিত হয়েছে
              </h1>
              <p className="text-sm text-[#56655F]">
                ডেমো রেফারেন্স:{' '}
                <strong className="font-num text-[#153B32]">
                  {confirmedOrder.orderId}
                </strong>
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF7F0] border border-[#E2DACB] p-4 text-sm text-[#1F2925] space-y-1.5">
            <p>
              <strong>ডেলিভারি এলাকা:</strong> {confirmedOrder.zoneLabel}
            </p>
            <p>
              <strong>পেমেন্ট মাধ্যম:</strong> ক্যাশ অন ডেলিভারি (COD ডেমো অপশন)
            </p>
            <p>
              <strong>মোট পরিশোধযোগ্য (নমুনা):</strong>{' '}
              <span className="font-num font-bold text-[#153B32]">
                {formatBDT(confirmedOrder.grandTotal)}
              </span>
            </p>
            <p className="text-xs text-[#56655F] pt-1">
              নিরাপত্তার জন্য আপনার নাম, ফোন নম্বর ও ঠিকানা কোনো ব্রাউজার স্টোরেজে সেভ করা হয়নি—শুধু অর্ডার রেফারেন্স ও পণ্যের তালিকা রি-অর্ডার ফিচারের জন্য রাখা হয়েছে।
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/orders"
              className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#A63F20] text-white text-sm font-semibold hover:bg-[#8C3318]"
            >
              অর্ডার ইতিহাস ও রি-অর্ডার দেখুন
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-[#153B32] text-[#153B32] text-sm font-semibold hover:bg-[#FAF7F0]"
            >
              আরও পণ্য দেখুন
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (enrichedItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#153B32]">
          চেকআউটের জন্য কার্টে কোনো পণ্য নেই
        </h1>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#A63F20] text-white text-sm font-semibold"
        >
          শপে ফিরে যান
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="mb-6">
        <span className="inline-block rounded bg-[#E8D7BD] px-2.5 py-0.5 text-xs font-bold text-[#153B32] mb-2">
          ডেমো চেকআউট — আসল পেমেন্ট বা চার্জ প্রযোজ্য নয়
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
          ডেলিভারি তথ্য ও ডেমো অর্ডার নিশ্চিতকরণ
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Form Fields */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#153B32]">প্রাপকের তথ্য</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-sm font-semibold text-[#153B32] mb-1.5"
                >
                  নাম / শপের নাম *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: তানভীর আহমেদ / ঢাকা ক্লথিং"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-sm font-semibold text-[#153B32] mb-1.5"
                >
                  মোবাইল নম্বর *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] font-num focus:border-[#153B32] focus:outline-none"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-district"
                  className="block text-sm font-semibold text-[#153B32] mb-1.5"
                >
                  জেলা *
                </label>
                <input
                  id="checkout-district"
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="যেমন: ঢাকা, চট্টগ্রাম, সিলেট"
                  aria-invalid={Boolean(errors.district)}
                  className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
                />
                {errors.district && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                    {errors.district}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-area"
                  className="block text-sm font-semibold text-[#153B32] mb-1.5"
                >
                  এলাকা বা উপজেলা *
                </label>
                <input
                  id="checkout-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="যেমন: মিরপুর ১০, উত্তরা, সাভার"
                  aria-invalid={Boolean(errors.area)}
                  className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
                />
                {errors.area && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                    {errors.area}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-zone"
                className="block text-sm font-semibold text-[#153B32] mb-1.5"
              >
                ডেলিভারি জোন ও নমুনা চার্জ
              </label>
              <select
                id="checkout-zone"
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value)}
                className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-white px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
              >
                {DELIVERY_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.label} — {formatBDT(z.fee)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block text-sm font-semibold text-[#153B32] mb-1.5"
              >
                বিস্তারিত ঠিকানা *
              </label>
              <textarea
                id="checkout-address"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="বাসা/দোকান নম্বর, রোড, সেক্টর বা নিকটস্থ পরিচিত স্থান"
                aria-invalid={Boolean(errors.address)}
                className="w-full rounded-lg border border-[#D8CFBE] p-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
              />
              {errors.address && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                  {errors.address}
                </p>
              )}
            </div>
          </div>

          {/* Payment Options */}
          <div className="rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#153B32]">
              পেমেন্ট অপশন (ডেমো ও কনফিগারযোগ্য প্লেসহোল্ডার)
            </h2>

            <div className="space-y-3">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${
                    opt.enabled
                      ? paymentMethod === opt.id
                        ? 'border-2 border-[#153B32] bg-[#FAF7F0] cursor-pointer'
                        : 'border-[#D8CFBE] bg-white cursor-pointer'
                      : 'border-[#E2DACB] bg-[#FAF7F0]/60 opacity-75 cursor-not-allowed'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={opt.id}
                    checked={paymentMethod === opt.id}
                    disabled={!opt.enabled}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="mt-1 h-4 w-4 accent-[#153B32]"
                  />
                  <div className="space-y-0.5">
                    <span className="block text-sm font-bold text-[#153B32]">
                      {opt.label}
                    </span>
                    <span className="block text-xs text-[#56655F]">
                      {opt.description}
                    </span>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex items-start gap-2.5 rounded-lg bg-[#E8D7BD]/40 p-3 text-xs text-[#1F2925]">
              <Info className="h-4 w-4 text-[#A63F20] shrink-0 mt-0.5" />
              <span>
                এই ডেমো সাইটে কোনো পেমেন্ট পাসওয়ার্ড, পিন বা ওটিপি চাওয়া হয় না এবং কোনো অনলাইন লেনদেন সম্পন্ন হয় না।
              </span>
            </div>
          </div>
        </div>

        {/* Right: Order Review & Confirm */}
        <aside className="lg:col-span-5 rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-6 space-y-5 sticky top-28">
          <h2 className="text-xl font-bold text-[#153B32]">পণ্য তালিকা</h2>

          <ul className="divide-y divide-[#E2DACB] text-sm">
            {enrichedItems.map((item) => (
              <li
                key={`${item.productId}::${item.variantId}`}
                className="py-3 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="font-semibold text-[#153B32]">{item.product.name}</p>
                  <p className="text-xs text-[#56655F] font-num">
                    {item.variant.sizeLabel} • {item.variant.packUnitLabel} × {item.quantity}
                  </p>
                </div>
                <span className="font-num font-bold text-[#153B32] shrink-0">
                  {formatBDT(item.lineTotal)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2.5 text-[15px] pt-3 border-t border-[#E2DACB]">
            <div className="flex items-center justify-between">
              <dt className="text-[#56655F]">সাবটোটাল</dt>
              <dd className="font-num font-semibold text-[#153B32]">
                {formatBDT(subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#56655F]">নমুনা ডেলিভারি ফি ({selectedZone.label})</dt>
              <dd className="font-num font-semibold text-[#153B32]">
                {formatBDT(deliveryFee)}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#E2DACB] text-lg font-bold">
              <dt className="text-[#153B32]">সর্বমোট</dt>
              <dd className="font-num text-[#153B32]">{formatBDT(grandTotal)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="w-full h-12 px-5 rounded-lg bg-[#A63F20] text-white text-base font-semibold hover:bg-[#8C3318] transition-colors cursor-pointer"
          >
            ডেমো সারাংশ সংরক্ষণ করুন
          </button>
        </aside>
      </form>
    </div>
  );
}
