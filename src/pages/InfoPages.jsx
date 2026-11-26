import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, RotateCcw, Phone, Mail, MapPin, Clock } from 'lucide-react';
import {
  CONTACT_CONFIG,
  DELIVERY_ZONES,
  POLICY_CONFIG,
} from '../config/storeConfig';
import { formatBDT } from '../data/products';

export function DeliveryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20] flex items-center gap-1.5">
          <Truck className="h-4 w-4" />
          <span>ডেলিভারি তথ্য</span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
          ডেলিভারি এলাকা ও নমুনা চার্জ
        </h1>
        <p className="text-base text-[#56655F]">
          নিচের এলাকা ও চার্জগুলো কেন্দ্রীয় কনফিগারেশন ফাইল থেকে যেকোনো সময় হালনাগাদ করা যায়।
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {DELIVERY_ZONES.map((zone) => (
          <div
            key={zone.id}
            className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2"
          >
            <h2 className="text-base font-bold text-[#153B32]">{zone.label}</h2>
            <p className="font-num text-2xl font-bold text-[#A63F20]">
              {formatBDT(zone.fee)}
            </p>
            <p className="text-sm text-[#56655F]">{zone.etaText}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E2DACB] bg-white p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#153B32]">সাধারণ ডেলিভারি নির্দেশিকা</h2>
        <ul className="space-y-2.5 text-[15px] text-[#1F2925] list-disc pl-5">
          {POLICY_CONFIG.deliveryNotes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ReturnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20] flex items-center gap-1.5">
          <RotateCcw className="h-4 w-4" />
          <span>রিটার্ন ও পরিবর্তন নীতি</span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
          পণ্য রিটার্ন ও এক্সচেঞ্জের নিয়মাবলি (ডেমো নীতিমালা)
        </h1>
      </div>

      <div className="rounded-2xl border border-[#E2DACB] bg-white p-6 space-y-4">
        <ul className="space-y-3 text-[15px] text-[#1F2925] list-disc pl-5">
          {POLICY_CONFIG.returnNotes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>

        <div className="pt-4 border-t border-[#E2DACB] flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#153B32] text-white text-sm font-semibold hover:bg-[#0F2D26]"
          >
            যোগাযোগ পেজে যান
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#A63F20]">
          যোগাযোগ
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32]">
          PackHaat (প্যাকহাট) সাপোর্ট ও ঠিকানা
        </h1>
        <p className="text-base text-[#56655F]">
          কেন্দ্রীয় কনফিগারেশন (<code className="font-num text-xs bg-[#E8D7BD]/50 px-1.5 py-0.5 rounded">src/config/storeConfig.js</code>) থেকে নিচের সব যোগাযোগ তথ্য সহজেই পরিবর্তন করা যাবে।
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#153B32] font-bold">
            <Phone className="h-4 w-4 text-[#A63F20]" />
            <span>ফোন</span>
          </div>
          <p className="text-sm text-[#1F2925] font-num">{CONTACT_CONFIG.phoneDisplay}</p>
        </div>

        <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#153B32] font-bold">
            <Mail className="h-4 w-4 text-[#A63F20]" />
            <span>ইমেইল</span>
          </div>
          <p className="text-sm text-[#1F2925] font-num">{CONTACT_CONFIG.email}</p>
        </div>

        <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#153B32] font-bold">
            <MapPin className="h-4 w-4 text-[#A63F20]" />
            <span>ঠিকানা</span>
          </div>
          <p className="text-sm text-[#1F2925]">{CONTACT_CONFIG.warehouseAddress}</p>
        </div>

        <div className="rounded-xl border border-[#E2DACB] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#153B32] font-bold">
            <Clock className="h-4 w-4 text-[#A63F20]" />
            <span>কার্যসময়</span>
          </div>
          <p className="text-sm text-[#1F2925]">{CONTACT_CONFIG.businessHours}</p>
        </div>
      </div>
    </div>
  );
}
