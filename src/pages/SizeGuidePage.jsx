import React from 'react';
import { Link } from 'react-router-dom';
import SizeGuideVisual from '../components/SizeGuideVisual';

export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div className="max-w-3xl space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20]">
          পার্সেল সাইজ গাইড
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
          প্যাকেজিংয়ের মাপ নেওয়া ও সঠিক ধরন বাছাই
        </h1>
        <p className="text-base text-[#56655F]">
          ভুল সাইজের ব্যাগ বা দুর্বল বক্সে পার্সেল নষ্ট হওয়া ঠেকাতে নিচের মাপ নেওয়ার নিয়ম ও উদাহরণ অনুসরণ করুন।
        </p>
      </div>

      <SizeGuideVisual />

      {/* Practical Size Reference Table */}
      <section className="rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-7 space-y-4">
        <h2 className="text-xl font-bold text-[#153B32]">
          সাধারণ পণ্যের জন্য প্রস্তাবিত সাইজ তালিকা
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E2DACB] bg-[#FAF7F0]">
                <th className="p-3.5 font-semibold text-[#153B32]">পণ্যের উদাহরণ</th>
                <th className="p-3.5 font-semibold text-[#153B32]">প্রস্তাবিত প্যাকেজিং</th>
                <th className="p-3.5 font-semibold text-[#153B32]">মাপ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DACB]">
              <tr>
                <td className="p-3.5">টি-শার্ট, হিজাব, মোবাইল কভার, ছোট বই</td>
                <td className="p-3.5">কুরিয়ার পলি ব্যাগ (ছোট)</td>
                <td className="p-3.5 font-num font-semibold text-[#153B32]">8×10"</td>
              </tr>
              <tr>
                <td className="p-3.5">থ্রি-পিস, পাঞ্জাবি, কুর্তি, ২টি শার্ট</td>
                <td className="p-3.5">কুরিয়ার পলি ব্যাগ (মাঝারি)</td>
                <td className="p-3.5 font-num font-semibold text-[#153B32]">10×14"</td>
              </tr>
              <tr>
                <td className="p-3.5">জিন্স, হুডি, শাড়ি, জুতার বক্স সহ প্যাক</td>
                <td className="p-3.5">কুরিয়ার পলি ব্যাগ (বড়)</td>
                <td className="p-3.5 font-num font-semibold text-[#153B32]">12×16" / 14×18"</td>
              </tr>
              <tr>
                <td className="p-3.5">স্কিনকেয়ার সিরাম, পারফিউম, মগ, ঘড়ি বক্স</td>
                <td className="p-3.5">বাবল র‍্যাপ + ক্রাফট মেইলার বক্স</td>
                <td className="p-3.5 font-num font-semibold text-[#153B32]">7×5×2.5" / 9×6×3"</td>
              </tr>
              <tr>
                <td className="p-3.5">মধুর জার, কাঁচের ক্রোকারিজ, হোলসেল স্টক</td>
                <td className="p-3.5">ডাবল বাবল র‍্যাপ + ৫-প্লাই কার্টন</td>
                <td className="p-3.5 font-num font-semibold text-[#153B32]">14×10×8" / 18×14×12"</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="pt-2">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#A63F20] text-white text-sm font-semibold hover:bg-[#8C3318]"
          >
            সব সাইজের পণ্য দেখুন
          </Link>
        </div>
      </section>
    </div>
  );
}
