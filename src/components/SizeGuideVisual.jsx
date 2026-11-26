import React from 'react';
import { Package, ShieldCheck, Layers } from 'lucide-react';

/**
 * Clean parcel measurement diagram (Length × Width × Height)
 * + clear guidance on when to choose a poly mailer, kraft carton, or protective wrap.
 */
export default function SizeGuideVisual({ compact = false }) {
  return (
    <div className="space-y-8">
      {/* Measurement Diagram + Dimensions Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl border border-[#E2DACB] bg-[#E8D7BD]/45 p-5 sm:p-8">
        <div className="lg:col-span-5 flex justify-center">
          <svg
            viewBox="0 0 320 230"
            className="w-full max-w-[300px] h-auto"
            role="img"
            aria-label="পার্সেলের দৈর্ঘ্য, প্রস্থ ও উচ্চতা মাপার ডায়াগ্রাম"
          >
            {/* Isometric box faces */}
            <polygon
              points="160,34 268,78 160,122 52,78"
              fill="#E8D7BD"
              stroke="#153B32"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="52,78 160,122 160,196 52,152"
              fill="#D9C19E"
              stroke="#153B32"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="268,78 160,122 160,196 268,152"
              fill="#CBB088"
              stroke="#153B32"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Top box flap center seam */}
            <line
              x1="106"
              y1="56"
              x2="214"
              y2="100"
              stroke="#153B32"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Length (L) arrow */}
            <line x1="46" y1="168" x2="154" y2="212" stroke="#A63F20" strokeWidth="2.2" />
            <circle cx="46" cy="168" r="3" fill="#A63F20" />
            <circle cx="154" cy="212" r="3" fill="#A63F20" />
            <rect x="64" y="185" width="76" height="22" rx="4" fill="#FAF7F0" />
            <text
              x="102"
              y="200"
              textAnchor="middle"
              fill="#A63F20"
              fontSize="12"
              fontWeight="700"
              fontFamily="Noto Sans Bengali, Inter, sans-serif"
            >
              দৈর্ঘ্য (L)
            </text>

            {/* Width (W) arrow */}
            <line x1="166" y1="212" x2="274" y2="168" stroke="#153B32" strokeWidth="2.2" />
            <circle cx="166" cy="212" r="3" fill="#153B32" />
            <circle cx="274" cy="168" r="3" fill="#153B32" />
            <rect x="190" y="185" width="70" height="22" rx="4" fill="#FAF7F0" />
            <text
              x="225"
              y="200"
              textAnchor="middle"
              fill="#153B32"
              fontSize="12"
              fontWeight="700"
              fontFamily="Noto Sans Bengali, Inter, sans-serif"
            >
              প্রস্থ (W)
            </text>

            {/* Height (H) arrow */}
            <line x1="286" y1="78" x2="286" y2="152" stroke="#153B32" strokeWidth="2.2" />
            <circle cx="286" cy="78" r="3" fill="#153B32" />
            <circle cx="286" cy="152" r="3" fill="#153B32" />
            <rect x="248" y="103" width="66" height="22" rx="4" fill="#FAF7F0" />
            <text
              x="281"
              y="118"
              textAnchor="middle"
              fill="#153B32"
              fontSize="12"
              fontWeight="700"
              fontFamily="Noto Sans Bengali, Inter, sans-serif"
            >
              উচ্চতা (H)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-[#153B32] leading-[1.35]">
            পার্সেলের সঠিক মাপ নেওয়ার সহজ নিয়ম
          </h3>
          <p className="text-[15px] text-[#1F2925] leading-relaxed">
            সঠিক সাইজের ব্যাগ বা বক্স বেছে নিলে প্যাকিং টেপ কম লাগে এবং পণ্য নড়াচড়া করে ক্ষতিগ্রস্ত হওয়ার ঝুঁকি কমে। মাপ নেওয়ার সময় পণ্যের আসল মাপের সাথে নিচের বাড়তি অংশ যোগ করুন:
          </p>
          <ul className="space-y-2.5 text-[15px] text-[#1F2925]">
            <li className="flex items-start gap-2.5">
              <span className="font-num font-bold text-[#A63F20] shrink-0">১.</span>
              <span>
                <strong>কুরিয়ার পলি ব্যাগ:</strong> পণ্যের প্রস্থ + উচ্চতা + ১.৫ ইঞ্চি এবং পণ্যের দৈর্ঘ্য + উচ্চতা + ২ ইঞ্চি ফ্ল্যাপ সিলের জন্য ধরুন।
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-num font-bold text-[#A63F20] shrink-0">২.</span>
              <span>
                <strong>ক্রাফট মেইলার ও কার্টন বক্স:</strong> ভঙ্গুর পণ্য হলে বাবল র‍্যাপ মোড়ানোর পর বক্সের ভেতরের মাপ (L × W × H) অন্তত ০.৫–১ ইঞ্চি বেশি রাখুন।
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* When to use Mailer vs Carton vs Protective Wrap */}
      {!compact && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2.5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8D7BD]/60 text-[#153B32]">
              <Package className="h-5 w-5" />
            </div>
            <h4 className="text-lg font-bold text-[#153B32]">কখন কুরিয়ার পলি ব্যাগ?</h4>
            <p className="text-sm text-[#56655F] leading-relaxed">
              টি-শার্ট, থ্রি-পিস, পাঞ্জাবি, ব্যাগ বা ভেঙে যাওয়ার ভয় নেই এমন নরম পণ্যের জন্য। ওজন কম থাকে এবং বৃষ্টির পানি থেকে সুরক্ষা দেয়।
            </p>
            <p className="text-sm font-medium text-[#153B32] font-num">
              উদাহরণ: 10×14" বা 12×16" পলি ব্যাগ
            </p>
          </div>

          <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2.5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8D7BD]/60 text-[#153B32]">
              <Layers className="h-5 w-5" />
            </div>
            <h4 className="text-lg font-bold text-[#153B32]">কখন মেইলার বক্স বা কার্টন?</h4>
            <p className="text-sm text-[#56655F] leading-relaxed">
              জুতা, স্কিনকেয়ার বোতল, বই, ক্যান্ডেল, গিফট হ্যাম্পার ও একাধিক পণ্য একসাথে পাঠাতে। কুরিয়ারের চাপে বক্স পণ্যকে চ্যাপ্টা হতে দেয় না।
            </p>
            <p className="text-sm font-medium text-[#153B32] font-num">
              উদাহরণ: 9×6×3" মেইলার বা ৩/৫-প্লাই কার্টন
            </p>
          </div>

          <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2.5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8D7BD]/60 text-[#153B32]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h4 className="text-lg font-bold text-[#153B32]">কখন বাবল র‍্যাপ ব্যবহার করবেন?</h4>
            <p className="text-sm text-[#56655F] leading-relaxed">
              কাঁচের জার, সিরামিক মগ, পারফিউম, ইলেকট্রনিক্স ও লিকুইড বোতল বক্সে ঢোকানোর আগে অন্তত ২ স্তর বাবল র‍্যাপ দিয়ে মুড়িয়ে নিন।
            </p>
            <p className="text-sm font-medium text-[#153B32] font-num">
              উদাহরণ: 12"×25m সিঙ্গেল বা ডাবল বাবল র‍্যাপ
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
