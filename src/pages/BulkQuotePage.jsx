import React, { useState, useEffect, useRef } from 'react';
import { Copy, Check, FileText, Upload, MessageCircle } from 'lucide-react';
import { BULK_CONFIG, CONTACT_CONFIG } from '../config/storeConfig';

export default function BulkQuotePage() {
  const [productType, setProductType] = useState(BULK_CONFIG.services[0].id);
  const [dimensions, setDimensions] = useState('');
  const [quantity, setQuantity] = useState('');
  const [printingReq, setPrintingReq] = useState('১ কালার লোগো প্রিন্ট');
  const [notes, setNotes] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [artworkFile, setArtworkFile] = useState(null);
  const [artworkPreviewUrl, setArtworkPreviewUrl] = useState(null);
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState(null);
  const submittedSummary = submission?.summary;
  const summaryHeadingRef = useRef(null);
  const [copied, setCopied] = useState(false);

  // Clean up object URL on change or unmount
  useEffect(() => {
    return () => {
      if (artworkPreviewUrl) URL.revokeObjectURL(artworkPreviewUrl);
    };
  }, [artworkPreviewUrl]);

  useEffect(() => {
    const heading = summaryHeadingRef.current;
    if (submission && heading) {
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: 'start' });
    }
  }, [submission]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (artworkPreviewUrl) {
      URL.revokeObjectURL(artworkPreviewUrl);
      setArtworkPreviewUrl(null);
    }
    if (!file) {
      setArtworkFile(null);
      return;
    }
    setArtworkFile(file);
    if (file.type.startsWith('image/')) {
      setArtworkPreviewUrl(URL.createObjectURL(file));
    }
  };

  const selectedService =
    BULK_CONFIG.services.find((s) => s.id === productType) ||
    BULK_CONFIG.services[0];

  const validate = () => {
    const next = {};
    if (!dimensions.trim()) {
      next.dimensions = 'আনুমানিক মাপ বা সাইজ লিখুন (যেমন 10×14" বা 9×6×3")।';
    }
    if (!quantity.trim()) {
      next.quantity = 'প্রয়োজনীয় পরিমাণ লিখুন (যেমন ৫০০ পিস বা ১০০০ পিস)।';
    }
    if (!contactName.trim()) {
      next.contactName = 'আপনার নাম বা ব্র্যান্ডের নাম লিখুন।';
    }
    const cleanPhone = contactPhone.replace(/[\s-]/g, '');
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
      next.contactPhone = 'যোগাযোগের জন্য সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `PackHaat (প্যাকহাট) — বাল্ক ও কাস্টম প্রিন্ট কোটেশন অনুরোধ`,
      `--------------------------------------------------`,
      `পণ্যের ধরন: ${selectedService.title}`,
      `মাপ / ডাইমেনশন: ${dimensions.trim()}`,
      `পরিমাণ: ${quantity.trim()}`,
      `প্রিন্টিং বিবরণ: ${printingReq}`,
      `আর্টওয়ার্ক ফাইল: ${artworkFile ? artworkFile.name : 'সংযুক্ত করা হয়নি'}`,
      `অতিরিক্ত নোট: ${notes.trim() || 'নেই'}`,
      `যোগাযোগ: ${contactName.trim()} (${contactPhone.trim()})`,
      `ন্যূনতম পরিমাণ ও লিড টাইম: ${BULK_CONFIG.defaultMoqNote}`,
    ];
    setSubmission({ summary: lines.join('\n') });
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback select if clipboard blocked
    }
  };

  const cleanWhatsappDigits = CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '');
  const hasRealWhatsapp = cleanWhatsappDigits.length >= 11;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="max-w-3xl mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#153B32] leading-[1.35]">
          কাস্টম প্যাকেজিংয়ের কোটেশন নিন
        </h1>
        <p className="mt-2 text-base text-[#56655F] leading-relaxed">
          ব্র্যান্ডেড বক্স, প্রিন্টেড পলি ব্যাগ বা লোগো স্টিকারের জন্য আপনার চাহিদা জানান।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Quote Request Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-7 space-y-5"
        >
          <h2 className="text-lg font-bold text-[#153B32]">পণ্যের বিবরণ</h2>
          <div>
            <label
              htmlFor="bulk-product-type"
              className="block text-sm font-semibold text-[#153B32] mb-1.5"
            >
              পণ্যের ধরন *
            </label>
            <select
              id="bulk-product-type"
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-white px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
            >
              {BULK_CONFIG.services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
              <option value="bulk-plain-carton">
                বাল্ক প্লেইন কার্টন / পলি ব্যাগ (প্রিন্ট ছাড়া)
              </option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="bulk-dimensions"
                className="block text-sm font-semibold text-[#153B32] mb-1.5"
              >
                মাপ / ডাইমেনশন *
              </label>
              <input
                id="bulk-dimensions"
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder='যেমন: 10×14" বা 9×6×3"'
                aria-invalid={Boolean(errors.dimensions)}
                className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] font-num focus:border-[#153B32] focus:outline-none"
              />
              {errors.dimensions && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                  {errors.dimensions}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="bulk-quantity"
                className="block text-sm font-semibold text-[#153B32] mb-1.5"
              >
                সম্ভাব্য পরিমাণ *
              </label>
              <input
                id="bulk-quantity"
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="যেমন: ১,০০০ পিস"
                aria-invalid={Boolean(errors.quantity)}
                className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
              />
              {errors.quantity && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                  {errors.quantity}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="bulk-printing"
              className="block text-sm font-semibold text-[#153B32] mb-1.5"
            >
              প্রিন্টিং চাহিদা
            </label>
            <select
              id="bulk-printing"
              value={printingReq}
              onChange={(e) => setPrintingReq(e.target.value)}
              className="w-full h-11 rounded-lg border border-[#D8CFBE] bg-white px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
            >
              <option value="১ কালার লোগো প্রিন্ট">১ কালার লোগো প্রিন্ট</option>
              <option value="২ কালার লোগো ও ঠিকানা প্রিন্ট">
                ২ কালার লোগো ও ঠিকানা প্রিন্ট
              </option>
              <option value="ফুল কালার / ব্র্যান্ডেড ডিজাইন">
                ফুল কালার / ব্র্যান্ডেড ডিজাইন
              </option>
              <option value="প্রিন্ট ছাড়া শুধু বাল্ক কোয়ান্টিটি">
                প্রিন্ট ছাড়া শুধু বাল্ক কোয়ান্টিটি
              </option>
            </select>
          </div>

          {/* Optional Local Artwork Preview (PNG, JPG, PDF) */}
          <div>
            <label
              htmlFor="bulk-artwork"
              className="block text-sm font-semibold text-[#153B32] mb-1.5"
            >
              লোগো বা ডিজাইন যোগ করুন (ঐচ্ছিক)
            </label>
            <div className="rounded-xl border border-dashed border-[#C7BDA9] bg-[#FAF7F0]/60 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <label
                  htmlFor="bulk-artwork"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#153B32] bg-white text-sm font-medium text-[#153B32] hover:bg-[#FAF7F0] cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  <span>ফাইল নির্বাচন করুন</span>
                </label>
                <input
                  id="bulk-artwork"
                  type="file"
                  accept={BULK_CONFIG.supportedArtworkFormats}
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <span className="text-xs text-[#56655F]">
                  PNG, JPG বা PDF। ছবির প্রিভিউ এখানেই দেখা যাবে।
                </span>
              </div>

              {artworkFile && (
                <div className="mt-3 pt-3 border-t border-[#E2DACB] flex items-center gap-3">
                  {artworkPreviewUrl ? (
                    <img
                      src={artworkPreviewUrl}
                      alt="নির্বাচিত আর্টওয়ার্ক প্রিভিউ"
                      className="h-16 w-16 rounded-lg object-contain border border-[#E2DACB] bg-white p-1"
                    />
                  ) : (
                    <div className="h-14 w-14 rounded-lg border border-[#E2DACB] bg-white flex items-center justify-center text-[#153B32]">
                      <FileText className="h-6 w-6" />
                    </div>
                  )}
                  <div className="text-sm">
                    <p className="font-semibold text-[#153B32]">{artworkFile.name}</p>
                    <p className="text-xs text-[#56655F] font-num">
                      {(artworkFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="bulk-notes"
              className="block text-sm font-semibold text-[#153B32] mb-1.5"
            >
              অতিরিক্ত তথ্য (ঐচ্ছিক)
            </label>
            <textarea
              id="bulk-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="রঙ, পুরুত্ব (GSM/মাইক্রন) বা ডেলিভারি জেলার তথ্য লিখতে পারেন"
              className="w-full rounded-lg border border-[#D8CFBE] p-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
            />
          </div>

          <h2 className="border-t border-[#E2DACB] pt-5 text-lg font-bold text-[#153B32]">
            যোগাযোগের তথ্য
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="bulk-contact-name"
                className="block text-sm font-semibold text-[#153B32] mb-1.5"
              >
                আপনার নাম / পেজের নাম *
              </label>
              <input
                id="bulk-contact-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="যেমন: কারুকাজ ফ্যাশন"
                aria-invalid={Boolean(errors.contactName)}
                className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] focus:border-[#153B32] focus:outline-none"
              />
              {errors.contactName && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                  {errors.contactName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="bulk-contact-phone"
                className="block text-sm font-semibold text-[#153B32] mb-1.5"
              >
                মোবাইল নম্বর *
              </label>
              <input
                id="bulk-contact-phone"
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="017XXXXXXXX"
                aria-invalid={Boolean(errors.contactPhone)}
                className="w-full h-11 rounded-lg border border-[#D8CFBE] px-3.5 text-sm text-[#1F2925] font-num focus:border-[#153B32] focus:outline-none"
              />
              {errors.contactPhone && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#A63F20]">
                  {errors.contactPhone}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 px-6 rounded-lg bg-[#A63F20] text-white text-base font-semibold hover:bg-[#8C3318] transition-colors cursor-pointer"
          >
            সারাংশ দেখুন
          </button>
        </form>

        {/* Right: Summary Output + Terms */}
        <aside className="lg:col-span-5 space-y-5">
          {submittedSummary ? (
            <div className="rounded-2xl border-2 border-[#153B32] bg-white p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <h2 ref={summaryHeadingRef} tabIndex={-1} className="scroll-mt-32 text-xl font-bold text-[#153B32]">
                  আপনার অনুরোধের সারাংশ
                </h2>
                <p className="text-xs text-[#56655F]">
                  সারাংশটি এখনো পাঠানো হয়নি। নিচের টেক্সট কপি করে ইমেইল বা মেসেজে পাঠাতে পারেন।
                </p>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl bg-[#FAF7F0] border border-[#E2DACB] p-4 text-xs sm:text-sm text-[#1F2925] font-sans leading-relaxed">
                {submittedSummary}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-[#153B32] text-white text-sm font-semibold hover:bg-[#0F2D26] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>কপি হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>সারাংশ কপি করুন</span>
                    </>
                  )}
                </button>

                {hasRealWhatsapp ? (
                  <a
                    href={`https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
                      submittedSummary
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-[#A63F20] text-white text-sm font-semibold hover:bg-[#8C3318]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp-এ পাঠান</span>
                  </a>
                ) : (
                  <span
                    title="src/config/storeConfig.js-এ আসল whatsappNumber যোগ করলে সক্রিয় হবে"
                    className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-[#D8CFBE] bg-[#FAF7F0] text-xs font-medium text-[#56655F]"
                  >
                    WhatsApp নম্বর কনফিগার করা নেই
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E2DACB] bg-white p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#153B32]">
                কোটেশন ও প্রিন্টিং তথ্য
              </h2>
              <ul className="space-y-3 text-sm text-[#1F2925]">
                <li className="border-b border-[#E2DACB] pb-2.5">
                  <span className="block text-[#56655F] text-xs">ন্যূনতম অর্ডার পরিমাণ (MOQ)</span>
                  <strong className="text-[#153B32]">{BULK_CONFIG.defaultMoqNote}</strong>
                </li>
                <li className="border-b border-[#E2DACB] pb-2.5">
                  <span className="block text-[#56655F] text-xs">উৎপাদন ও ডেলিভারি সময়সীমা</span>
                  <strong className="text-[#153B32]">{BULK_CONFIG.defaultLeadTimeNote}</strong>
                </li>
                <li>
                  <span className="block text-[#56655F] text-xs">আর্টওয়ার্ক ফরম্যাট</span>
                  <strong className="text-[#153B32] font-num">PNG, JPG, PDF</strong>
                </li>
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
