import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Printer, Ruler } from 'lucide-react';
import { BRAND_CONFIG, BULK_CONFIG } from '../config/storeConfig';
import { CATEGORIES, HERO_IMAGE } from '../data/products';
import KitComparisonSection from '../components/KitComparisonSection';
import SizeGuideVisual from '../components/SizeGuideVisual';

export default function HomePage() {
  const individualCategories = CATEGORIES.filter((c) => c.slug !== 'kits');

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="border-b border-[#E2DACB] bg-[#E8D7BD]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: HTML Text & Two Primary Paths */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[#A63F20]">
                বাংলাদেশের অনলাইন সেলার ও রিটেইলারদের জন্য
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#153B32] leading-[1.3]">
                {BRAND_CONFIG.tagline}
              </h1>

              <p className="text-base sm:text-[17px] text-[#1F2925] leading-[1.7] max-w-xl">
                {BRAND_CONFIG.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="#kits"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#A63F20] text-white text-base font-semibold hover:bg-[#8C3318] transition-colors"
                >
                  <span>প্যাকেজিং কিট দেখুন</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <Link
                  to="/bulk-quote"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg border-2 border-[#153B32] bg-white/70 text-[#153B32] text-base font-semibold hover:bg-[#153B32] hover:text-white transition-colors"
                >
                  <span>বাল্ক কোটেশন নিন</span>
                </Link>
              </div>
            </div>

            {/* Right: Clean Studio Composition */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#D9CCB5] bg-[#FAF7F0] shadow-sm">
                <img
                  src={HERO_IMAGE}
                  alt="প্যাকহাট প্যাকেজিং সাপ্লাই — ক্রাফট মেইলার বক্স, কুরিয়ার পলি ব্যাগ, প্যাকিং টেপ ও থার্মাল শিপিং লেবেল"
                  className="w-full h-auto aspect-[4/3] object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shopping Path 1: Ready-made Kits (25, 50, 100 parcels) */}
      <KitComparisonSection />

      {/* Shopping Path 2: Individual Supply Categories Grid */}
      <section className="border-t border-[#E2DACB] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20] mb-1.5">
                আলাদা প্যাকিং সরঞ্জাম
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
                প্রয়োজন অনুযায়ী আলাদা প্যাক কিনুন
              </h2>
              <p className="mt-2 text-base text-[#56655F]">
                পলি ব্যাগ, ক্রাফট মেইলার বক্স, কার্টন, বাবল র‍্যাপ, প্যাকিং টেপ ও শিপিং লেবেল — পণ্যের ধরন অনুযায়ী বেছে নিন।
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#153B32] hover:text-[#A63F20] shrink-0"
            >
              <span>সব পণ্য দেখুন</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {individualCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-[#E2DACB] bg-[#FAF7F0]/70 p-4 transition-all hover:border-[#153B32] hover:bg-white hover:shadow-sm"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E2DACB] bg-[#FAF7F0]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <h3 className="text-lg font-bold text-[#153B32] group-hover:text-[#A63F20] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-[#56655F] leading-snug">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Short Size Guide */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20] mb-1.5 flex items-center gap-1.5">
              <Ruler className="h-4 w-4" />
              <span>পার্সেল সাইজ গাইড</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
              কোন পণ্যে কোন মাপের প্যাকেজিং লাগবে?
            </h2>
          </div>
          <Link
            to="/size-guide"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#153B32] hover:text-[#A63F20]"
          >
            <span>পূর্ণ সাইজ গাইড ও উদাহরণ</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <SizeGuideVisual compact />
      </section>

      {/* Shopping Path 3: Bulk & Custom Print Section */}
      <section className="border-t border-[#E2DACB] bg-[#E8D7BD]/35 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#D8C8AE] bg-white p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20] flex items-center gap-1.5">
                  <Printer className="h-4 w-4" />
                  <span>বাল্ক ও কাস্টম প্রিন্ট</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
                  বড় পরিমাণে বা নিজের লোগো প্রিন্ট করা প্যাকেজিং প্রয়োজন?
                </h2>
                <p className="text-base text-[#56655F] leading-relaxed">
                  ব্র্যান্ডেড মেইলার বক্স, কাস্টম প্রিন্টেড কুরিয়ার ব্যাগ ও লোগো স্টিকারের জন্য সরাসরি কোটেশন অনুরোধ পাঠান। ন্যূনতম পরিমাণ ও ডেলিভারি সময়সীমা আপনার ডিজাইন ও মাপ অনুযায়ী নির্ধারিত হয়।
                </p>
                <div className="pt-2">
                  <Link
                    to="/bulk-quote"
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#A63F20] text-white text-base font-semibold hover:bg-[#8C3318] transition-colors"
                  >
                    <span>বাল্ক কোটেশন ফর্ম পূরণ করুন</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {BULK_CONFIG.services.map((service) => (
                  <div
                    key={service.id}
                    className="rounded-xl border border-[#E2DACB] bg-[#FAF7F0] p-4 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-base font-bold text-[#153B32] leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#56655F] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E2DACB] space-y-1 text-xs text-[#56655F]">
                      <p>
                        ন্যূনতম পরিমাণ:{' '}
                        <span className="font-medium text-[#153B32]">
                          {service.minQuantity}
                        </span>
                      </p>
                      <p>
                        প্রস্তুত সময়:{' '}
                        <span className="font-medium text-[#153B32]">
                          {service.leadTime}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
