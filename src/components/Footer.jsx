import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { BRAND_CONFIG, CONTACT_CONFIG } from '../config/storeConfig';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-[#153B32] text-[#FAF7F0] mt-16 border-t border-[#153B32]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-block rounded-md">
              <BrandLogo variant="light" showBangla />
            </Link>
            <p className="text-[15px] text-[#E8D7BD] leading-relaxed">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#FAF7F0]/80 leading-relaxed">
              অনলাইন সেলার, এফ-কমার্স ও রিটেইল ব্যবসার জন্য পরিপাটি এবং নির্ভরযোগ্য পার্সেল প্যাকেজিং সাপ্লাই।
            </p>
          </div>

          {/* Categories Column */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E8D7BD] mb-4">
              ক্যাটাগরি
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[#FAF7F0]/85 hover:text-white underline-offset-4 hover:underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links Column */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E8D7BD] mb-4">
              সাহায্য ও তথ্য
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link
                  to="/size-guide"
                  className="text-[#FAF7F0]/85 hover:text-white underline-offset-4 hover:underline"
                >
                  পার্সেল সাইজ গাইড
                </Link>
              </li>
              <li>
                <Link
                  to="/bulk-quote"
                  className="text-[#FAF7F0]/85 hover:text-white underline-offset-4 hover:underline"
                >
                  বাল্ক ও কাস্টম প্রিন্ট কোটেশন
                </Link>
              </li>
              <li>
                <Link
                  to="/delivery"
                  className="text-[#FAF7F0]/85 hover:text-white underline-offset-4 hover:underline"
                >
                  ডেলিভারি তথ্য ও চার্জ
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-[#FAF7F0]/85 hover:text-white underline-offset-4 hover:underline"
                >
                  রিটার্ন ও পরিবর্তন নীতি
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="text-[#FAF7F0]/85 hover:text-white underline-offset-4 hover:underline"
                >
                  আগের অর্ডার ও রি-অর্ডার
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#FAF7F0]/85 hover:text-white underline-offset-4 hover:underline"
                >
                  যোগাযোগ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Summary Column */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E8D7BD] mb-4">
              যোগাযোগ ও সময়সূচি
            </h2>
            <div className="space-y-2.5 text-sm text-[#FAF7F0]/85 leading-relaxed">
              <p>{CONTACT_CONFIG.warehouseAddress}</p>
              <p className="font-num">{CONTACT_CONFIG.phoneDisplay}</p>
              <p className="font-num">{CONTACT_CONFIG.email}</p>
              <p className="text-[#E8D7BD]">{CONTACT_CONFIG.businessHours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FAF7F0]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[#FAF7F0]/75">
          <p>
            © {new Date().getFullYear()} PackHaat (প্যাকহাট) — ফ্রন্টএন্ড ডেমো স্টোরফ্রন্ট।
          </p>
          <p>সব মূল্য ও স্টক তথ্য কেন্দ্রীয় কনফিগারেশন থেকে পরিবর্তনযোগ্য।</p>
        </div>
      </div>
    </footer>
  );
}
