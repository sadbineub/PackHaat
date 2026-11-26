/**
 * PackHaat Central Store Configuration
 * ---------------------------------------------------------------------------
 * Edit brand details, colors reference, delivery charges, payment options,
 * bulk quote settings, and business contact details in this single file.
 */

export const BRAND_CONFIG = {
  name: 'PackHaat',
  banglaName: 'প্যাকহাট',
  tagline: 'পার্সেল পাঠানোর সবকিছু, এক জায়গায়।',
  heroSubtitle:
    'ফেসবুক-ইনস্টাগ্রাম সেলার ও অনলাইন স্টোরের প্রতিদিনের পার্সেল প্যাকেজিংয়ের জন্য রেডিমেড কিট, কুরিয়ার পলি ব্যাগ, বক্স ও আনুষঙ্গিক সরঞ্জাম।',
  colors: {
    forest: '#153B32',
    warmBg: '#FAF7F0',
    white: '#FFFFFF',
    lightKraft: '#E8D7BD',
    terracotta: '#A63F20',
    ink: '#1F2925',
    mutedGreen: '#56655F',
  },
  fonts: {
    bangla: 'Noto Sans Bengali',
    englishAndNumbers: 'Inter',
  },
};

/**
 * Editable Delivery Zones & Sample Charges (in BDT ৳)
 */
export const DELIVERY_ZONES = [
  {
    id: 'dhaka-city',
    label: 'ঢাকা সিটি',
    etaText: 'সাধারণত ১–২ কার্যদিবস (কুরিয়ার/লোকাল রাইডার)',
    fee: 70,
  },
  {
    id: 'dhaka-suburb',
    label: 'ঢাকা উপশহর (সাভার, গাজীপুর, নারায়ণগঞ্জ, কেরানীগঞ্জ)',
    etaText: 'সাধারণত ২–৩ কার্যদিবস',
    fee: 100,
  },
  {
    id: 'outside-dhaka',
    label: 'ঢাকার বাইরে (সারা বাংলাদেশ)',
    etaText: 'সাধারণত ২–৪ কার্যদিবস (কুরিয়ার পিকআপ বা হোম ডেলিভারি)',
    fee: 130,
  },
];

/**
 * Editable Payment Options for Demo Checkout
 * Note: bKash & Nagad are configurable placeholders — no credentials are collected.
 */
export const PAYMENT_OPTIONS = [
  {
    id: 'cod',
    label: 'ক্যাশ অন ডেলিভারি (COD) — ডেমো অপশন',
    description: 'পণ্য হাতে পেয়ে ডেলিভারি চার্জসহ মূল্য পরিশোধ করার ডেমো অপশন।',
    enabled: true,
    isPlaceholder: false,
  },
  {
    id: 'bkash',
    label: 'বিকাশ (bKash) — কনফিগারযোগ্য প্লেসহোল্ডার',
    description: 'মার্চেন্ট পেমেন্ট গেটওয়ে বা সেন্ড মানি কনফিগার করার পর সক্রিয় হবে।',
    enabled: false,
    isPlaceholder: true,
    configuredNumber: '', // ব্যাকএন্ড/মার্চেন্ট নম্বর যুক্ত হলে এখানে দিন
  },
  {
    id: 'nagad',
    label: 'নগদ (Nagad) — কনফিগারযোগ্য প্লেসহোল্ডার',
    description: 'মার্চেন্ট অ্যাকাউন্ট যুক্ত করার পর অনলাইন পেমেন্টের জন্য সক্রিয় হবে।',
    enabled: false,
    isPlaceholder: true,
    configuredNumber: '',
  },
];

/**
 * Bulk & Custom-Print Quote Terms
 */
export const BULK_CONFIG = {
  defaultMoqNote: 'কোটেশনে নিশ্চিত করা হবে',
  defaultLeadTimeNote: 'কোটেশনে নিশ্চিত করা হবে',
  supportedArtworkFormats: '.png, .jpg, .jpeg, .pdf',
  services: [
    {
      id: 'printed-poly',
      title: 'কাস্টম প্রিন্টেড কুরিয়ার পলি ব্যাগ',
      description: 'আপনার ব্র্যান্ডের লোগো ও রঙ অনুযায়ী ১–২ কালার প্রিন্টসহ সেলফ-সিল পলি মেইলার।',
      minQuantity: 'কোটেশনে নিশ্চিত করা হবে',
      leadTime: 'কোটেশনে নিশ্চিত করা হবে',
    },
    {
      id: 'branded-mailer',
      title: 'ব্র্যান্ডেড ক্রাফট মেইলার ও কার্টন বক্স',
      description: 'কাস্টম ডাই-কাট সাইজ ও ভেতরে-বাইরে ব্র্যান্ডিং প্রিন্টসহ ঢেউখেলানো বক্স।',
      minQuantity: 'কোটেশনে নিশ্চিত করা হবে',
      leadTime: 'কোটেশনে নিশ্চিত করা হবে',
    },
    {
      id: 'logo-sticker',
      title: 'লোগো স্টিকার, থ্যাংক ইউ কার্ড ও প্রিন্টেড টেপ',
      description: 'পার্সেল সিল করার কাস্টম লোগো স্টিকার রোল ও ব্র্যান্ডেড প্যাকিং টেপ।',
      minQuantity: 'কোটেশনে নিশ্চিত করা হবে',
      leadTime: 'কোটেশনে নিশ্চিত করা হবে',
    },
  ],
};

/**
 * Business Contact & Configurable WhatsApp Details
 * To enable the direct WhatsApp button on the Bulk Quote page, set `whatsappNumber`
 * to a real business WhatsApp number with country code (e.g. '8801700000000').
 */
export const CONTACT_CONFIG = {
  businessName: 'PackHaat (প্যাকহাট) — ডেমো সাপ্লায়ার স্টোর',
  phoneDisplay: 'কনফিগারযোগ্য ফোন নম্বর (+880 1XXX-XXXXXX)',
  email: 'orders@packhaat.example',
  warehouseAddress: 'ডেমো গুদাম ও পিকআপ পয়েন্ট: মিরপুর / মোহাম্মদপুর, ঢাকা (প্রজেক্ট কনফিগারেশনে পরিবর্তনযোগ্য)',
  businessHours: 'শনিবার – বৃহস্পতিবার, সকাল ১০:০০ – সন্ধ্যা ৭:০০',
  whatsappNumber: '', // Set real digits e.g. '8801712345678' to activate customer-initiated WhatsApp link
};

/**
 * Editable Delivery & Returns Information
 */
export const POLICY_CONFIG = {
  deliveryNotes: [
    'অর্ডার কনফার্ম করার পর প্যাকহাটের ডেমো সময়সূচি অনুযায়ী ঢাকা ও ঢাকার বাইরে কুরিয়ারে পাঠানো হয়।',
    'বাল্ক বা ভারী কার্টন অর্ডারের ক্ষেত্রে ওজন ও ভলিউম অনুযায়ী ডেলিভারি চার্জ কোটেশনে সমন্বয় করা হতে পারে।',
    'সঠিক ঠিকানা ও সচল মোবাইল নম্বর দিলে কুরিয়ার রাইডারের সাথে সমন্বয় সহজ হয়।',
  ],
  returnNotes: [
    'ভুল সাইজ, ক্ষতিগ্রস্ত বা কম সংখ্যক পণ্য ডেলিভারি হলে ডেলিভারির ২৪–৪৮ ঘণ্টার মধ্যে আনবক্সিং ছবিসহ যোগাযোগ করার পরামর্শ দেওয়া হয়।',
    'ব্যবহৃত বা খোলা পলি ব্যাগের রোল/প্যাক সাধারণ রিটার্নের আওতাভুক্ত নয়, তবে প্রোডাকশন ত্রুটি থাকলে পরিবর্তনযোগ্য।',
    'কাস্টম-প্রিন্টেড পণ্য (লোগো প্রিন্ট করা ব্যাগ বা বক্স) প্রিন্ট প্রুফ অনুমোদনের পর তৈরি হওয়ায় কেবল মুদ্রণ বা মাপের বড় ত্রুটিতেই রিটার্ন বিবেচিত হয়।',
  ],
};

/**
 * Demo Order History Seed (stores only non-personal order references & product items)
 */
export const INITIAL_DEMO_ORDERS = [
  {
    id: 'PH-2026-1042',
    dateLabel: 'নমুনা অর্ডার — ১৮ নভেম্বর ২০২৬',
    zoneLabel: 'ঢাকা সিটি',
    statusLabel: 'ডেমো ডেলিভারি সম্পন্ন',
    deliveryFee: 70,
    items: [
      {
        productId: 'kit-50',
        variantId: 'kit-50-standard',
        quantity: 1,
      },
      {
        productId: 'clear-bopp-tape',
        variantId: 'tape-clear-6',
        quantity: 1,
      },
    ],
  },
  {
    id: 'PH-2026-0987',
    dateLabel: 'নমুনা অর্ডার — ০৫ নভেম্বর ২০২৬',
    zoneLabel: 'ঢাকার বাইরে',
    statusLabel: 'ডেমো ডেলিভারি সম্পন্ন',
    deliveryFee: 130,
    items: [
      {
        productId: 'poly-bag-white-matte',
        variantId: 'poly-white-10x14-100',
        quantity: 2,
      },
      {
        productId: 'kraft-mailer-box',
        variantId: 'mailer-9x6x3-25',
        quantity: 1,
      },
    ],
  },
];
