/**
 * PackHaat Product Catalog & Categories
 * ---------------------------------------------------------------------------
 * Edit prices, stock availability, product sizes, pack counts, and local
 * studio product images here. Every product uses locally bundled WebP assets.
 */

import heroStudioImg from '../assets/images/hero-studio.webp';
import kit25Img from '../assets/images/kit-25.webp';
import kit50Img from '../assets/images/kit-50.webp';
import kit100Img from '../assets/images/kit-100.webp';
import polyWhiteImg from '../assets/images/poly-white.webp';
import polyCharcoalImg from '../assets/images/poly-charcoal.webp';
import polyForestImg from '../assets/images/poly-forest.webp';
import mailerKraftImg from '../assets/images/mailer-kraft.webp';
import mailerGiftImg from '../assets/images/mailer-gift.webp';
import carton3PlyImg from '../assets/images/carton-3ply.webp';
import carton5PlyImg from '../assets/images/carton-5ply.webp';
import bubbleWrapImg from '../assets/images/bubble-wrap.webp';
import bubbleDoubleImg from '../assets/images/bubble-double.webp';
import tapeClearImg from '../assets/images/tape-clear.webp';
import tapeKraftImg from '../assets/images/tape-kraft.webp';
import labelsThermalImg from '../assets/images/labels-thermal.webp';
import labelsStripImg from '../assets/images/labels-strip.webp';

export const HERO_IMAGE = heroStudioImg;

export const CATEGORIES = [
  {
    slug: 'kits',
    name: 'প্যাকেজিং কিট',
    shortName: 'প্যাকিং কিট',
    description: '২৫, ৫০ ও ১০০ পার্সেলের রেডিমেড কম্বো কিট',
    image: kit50Img,
  },
  {
    slug: 'courier-poly-bags',
    name: 'কুরিয়ার পলি ব্যাগ',
    shortName: 'পলি ব্যাগ',
    description: 'টেম্পার-এভিডেন্ট সেলফ-সিল মেইলার ব্যাগ',
    image: polyCharcoalImg,
  },
  {
    slug: 'kraft-mailer-boxes',
    name: 'ক্রাফট মেইলার বক্স',
    shortName: 'মেইলার বক্স',
    description: 'ভঙ্গুর ও প্রিমিয়াম পণ্যের ডাই-কাট ক্রাফট বক্স',
    image: mailerKraftImg,
  },
  {
    slug: 'corrugated-cartons',
    name: 'কার্টন বক্স',
    shortName: 'কার্টন বক্স',
    description: '৩-প্লাই ও ৫-প্লাই মজবুত শিপিং কার্টন',
    image: carton3PlyImg,
  },
  {
    slug: 'bubble-wrap',
    name: 'বাবল র‍্যাপ',
    shortName: 'বাবল র‍্যাপ',
    description: 'গ্লাস, স্কিনকেয়ার ও গ্যাজেট সুরক্ষার এয়ার বাবল রোল',
    image: bubbleWrapImg,
  },
  {
    slug: 'packing-tape',
    name: 'প্যাকিং টেপ',
    shortName: 'প্যাকিং টেপ',
    description: 'ক্লিয়ার BOPP ও ইকো ক্রাফট পেপার টেপ',
    image: tapeClearImg,
  },
  {
    slug: 'shipping-labels',
    name: 'শিপিং লেবেল',
    shortName: 'শিপিং লেবেল',
    description: '৪×৬ থার্মাল লেবেল রোল ও পার্সেল সিল স্টিকার',
    image: labelsThermalImg,
  },
];

export const PRODUCTS = [
  // =========================================================================
  // 1. READY-MADE PARCEL KITS (25, 50, 100 parcels)
  // =========================================================================
  {
    id: 'kit-25',
    slug: 'starter-25-parcel-kit',
    isKit: true,
    kitParcelCount: 25,
    kitFeatured: false,
    category: 'kits',
    name: '২৫ পার্সেল স্টার্টার প্যাকেজিং কিট',
    englishName: 'Starter 25-Parcel Kit',
    shortDesc: 'নতুন অনলাইন শপ বা পরীক্ষামূলক মাসিক শিপমেন্টের জন্য সম্পূর্ণ স্টার্টার প্যাক।',
    material: '৬০ মাইক্রন LDPE কুরিয়ার পলি, ৪৫ মাইক্রন BOPP টেপ ও ম্যাট অ্যাডহেসিভ লেবেল',
    suggestedUse: 'কাপড়, ছোট এক্সেসরিজ, ঘড়ি ও হালকা পার্সেল পাঠানোর জন্য উপযোগী।',
    dimensionsSummary: '৩টি মিক্সড সাইজ (8×10", 10×14", 12×16")',
    unitLabel: 'পার্সেল',
    images: [kit25Img, polyWhiteImg, tapeClearImg],
    imageAlt: '২৫ পার্সেল স্টার্টার প্যাকেজিং কিট — তিনটি সাইজের পলি ব্যাগ, ১ রোল ক্লিয়ার টেপ ও শিপিং লেবেল স্ট্রিপ',
    kitBreakdown: [
      { label: 'ছোট পলি ব্যাগ (8×10")', qty: '১০ পিস' },
      { label: 'মাঝারি পলি ব্যাগ (10×14")', qty: '১০ পিস' },
      { label: 'বড় পলি ব্যাগ (12×16")', qty: '৫ পিস' },
      { label: 'ক্লিয়ার প্যাকিং টেপ (২ ইঞ্চি)', qty: '১ রোল' },
      { label: 'শিপিং অ্যাড্রেস লেবেল স্ট্রিপ', qty: '২৫টি লেবেল' },
    ],
    approxCostPerParcel: 14,
    variants: [
      {
        id: 'kit-25-standard',
        sizeLabel: 'মিক্সড (8×10", 10×14", 12×16")',
        packQuantity: 25,
        packUnitLabel: '২৫ পার্সেল কিট',
        price: 350,
        stock: 28,
      },
    ],
  },
  {
    id: 'kit-50',
    slug: 'seller-50-parcel-kit',
    isKit: true,
    kitParcelCount: 50,
    kitFeatured: true,
    category: 'kits',
    name: '৫০ পার্সেল সেলার বিজনেস কিট',
    englishName: 'Seller 50-Parcel Kit',
    shortDesc: 'নিয়মিত ফেসবুক ও ইনস্টাগ্রাম পেজের জন্য সবচেয়ে ভারসাম্যপূর্ণ প্যাকেজিং কিট।',
    material: '৬০ মাইক্রন কো-এক্সট্রুডেড পলি, ২ রোল BOPP টেপ, বাবল র‍্যাপ ও থার্মাল লেবেল',
    suggestedUse: 'ফ্যাশন, স্কিনকেয়ার, গ্যাজেট ও ডেইলি ২–৪টি পার্সেল পাঠানো সেলারদের জন্য।',
    dimensionsSummary: '৩টি মিক্সড সাইজ + বাবল র‍্যাপ (12"×10m)',
    unitLabel: 'পার্সেল',
    images: [kit50Img, polyCharcoalImg, bubbleWrapImg],
    imageAlt: '৫০ পার্সেল সেলার বিজনেস কিট — ৩ সাইজের পলি ব্যাগ, ২ রোল টেপ, শিপিং লেবেল ও বাবল র‍্যাপ',
    kitBreakdown: [
      { label: 'ছোট পলি ব্যাগ (8×10")', qty: '১৫ পিস' },
      { label: 'মাঝারি পলি ব্যাগ (10×14")', qty: '২৫ পিস' },
      { label: 'বড় পলি ব্যাগ (12×16")', qty: '১০ পিস' },
      { label: 'ক্লিয়ার প্যাকিং টেপ (২ ইঞ্চি)', qty: '২ রোল' },
      { label: 'শিপিং লেবেল রোল', qty: '১০০টি লেবেল' },
      { label: 'প্রোটেক্টিভ বাবল র‍্যাপ (১২ ইঞ্চি × ১০ মিটার)', qty: '১ রোল' },
    ],
    approxCostPerParcel: 15,
    variants: [
      {
        id: 'kit-50-standard',
        sizeLabel: 'মিক্সড + বাবল র‍্যাপ (8×10", 10×14", 12×16")',
        packQuantity: 50,
        packUnitLabel: '৫০ পার্সেল কিট',
        price: 750,
        stock: 36,
      },
    ],
  },
  {
    id: 'kit-100',
    slug: 'growth-100-parcel-kit',
    isKit: true,
    kitParcelCount: 100,
    kitFeatured: false,
    category: 'kits',
    name: '১০০ পার্সেল গ্রোথ প্যাকেজিং কিট',
    englishName: 'Growth 100-Parcel Kit',
    shortDesc: 'ব্যস্ত অনলাইন স্টোর ও বেশি ভলিউমের পার্সেলের জন্য বক্স ও ব্যাগসহ ফুল সেট।',
    material: '৬০ মাইক্রন পলি, ৩-প্লাই ক্রাফট মেইলার বক্স, BOPP ও ক্রাফট টেপ, বাবল র‍্যাপ',
    suggestedUse: 'দৈনিক ৫+ অর্ডার, মিক্সড পোশাক ও ভঙ্গুর প্রোডাক্ট ডেলিভারির জন্য।',
    dimensionsSummary: 'পলি ব্যাগ + ১০টি ক্রাফট মেইলার বক্স + বাবল র‍্যাপ',
    unitLabel: 'পার্সেল',
    images: [kit100Img, mailerKraftImg, labelsThermalImg],
    imageAlt: '১০০ পার্সেল গ্রোথ প্যাকেজিং কিট — পলি ব্যাগ, ফ্ল্যাট ক্রাফট মেইলার বক্স, ৩ রোল টেপ, থার্মাল লেবেল ও বাবল র‍্যাপ',
    kitBreakdown: [
      { label: 'ছোট পলি ব্যাগ (8×10")', qty: '২৫ পিস' },
      { label: 'মাঝারি পলি ব্যাগ (10×14")', qty: '৪৫ পিস' },
      { label: 'বড় পলি ব্যাগ (12×16")', qty: '২০ পিস' },
      { label: 'ক্রাফট মেইলার বক্স (9×6×3")', qty: '১০ পিস' },
      { label: 'প্যাকিং টেপ (২ ক্লিয়ার + ১ ক্রাফট)', qty: '৩ রোল' },
      { label: '৪×৬ থার্মাল শিপিং লেবেল', qty: '২৫০টি লেবেল' },
      { label: 'বাবল র‍্যাপ (১২ ইঞ্চি × ১৫ মিটার)', qty: '১ রোল' },
    ],
    approxCostPerParcel: 16,
    variants: [
      {
        id: 'kit-100-standard',
        sizeLabel: 'মিক্সড পলি + ১০টি মেইলার বক্স',
        packQuantity: 100,
        packUnitLabel: '১০০ পার্সেল কিট',
        price: 1590,
        stock: 19,
      },
    ],
  },

  // =========================================================================
  // 2. COURIER POLY BAGS
  // =========================================================================
  {
    id: 'poly-bag-white-matte',
    slug: 'white-matte-courier-poly-bag',
    isKit: false,
    category: 'courier-poly-bags',
    name: 'হোয়াইট ম্যাট কুরিয়ার পলি ব্যাগ',
    englishName: 'White Matte Courier Poly Bag',
    shortDesc: 'ভেতরে কালো অপাচিটি লেয়ারসহ টেম্পার-এভিডেন্ট সেলফ-সিল পলি মেইলার।',
    material: '৬০ মাইক্রন কো-এক্সট্রুডেড LDPE/HDPE ব্লেন্ড, পার্মানেন্ট হট-মেল্ট গ্লু স্ট্রিপ',
    suggestedUse: 'টি-শার্ট, থ্রি-পিস, কসমেটিকস পাউচ ও ডকুমেন্ট পাঠানোর জন্য আদর্শ।',
    dimensionsSummary: '8×10", 10×14", 12×16", 14×18"',
    unitLabel: 'পিস',
    images: [polyWhiteImg, polyCharcoalImg],
    imageAlt: 'হোয়াইট ম্যাট কুরিয়ার পলি ব্যাগের স্তূপ ও খোলা সেলফ-সিল ফ্ল্যাপ',
    variants: [
      { id: 'poly-white-8x10-50', sizeLabel: '8×10"', packQuantity: 50, packUnitLabel: '৫০ পিস প্যাক', price: 210, stock: 45 },
      { id: 'poly-white-10x14-50', sizeLabel: '10×14"', packQuantity: 50, packUnitLabel: '৫০ পিস প্যাক', price: 290, stock: 60 },
      { id: 'poly-white-10x14-100', sizeLabel: '10×14"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 540, stock: 40 },
      { id: 'poly-white-12x16-100', sizeLabel: '12×16"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 690, stock: 30 },
      { id: 'poly-white-14x18-100', sizeLabel: '14×18"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 840, stock: 0 },
    ],
  },
  {
    id: 'poly-bag-charcoal-matte',
    slug: 'charcoal-matte-courier-poly-bag',
    isKit: false,
    category: 'courier-poly-bags',
    name: 'চারকোল ম্যাট কুরিয়ার পলি ব্যাগ',
    englishName: 'Charcoal Matte Courier Poly Bag',
    shortDesc: 'দাগ ও পানি প্রতিরোধী গাঢ় চারকোল রঙের মজবুত কুরিয়ার পলি ব্যাগ।',
    material: '৬৫ মাইক্রন ভারি গ্রেড ভার্জিন পলি, ছিঁড়ে না যাওয়া সাইড সিল',
    suggestedUse: 'শার্ট, জিন্স, কুর্তি, জুতার বক্স ও মিডিয়াম গার্মেন্টস পার্সেলের জন্য।',
    dimensionsSummary: '10×14", 12×16", 14×18"',
    unitLabel: 'পিস',
    images: [polyCharcoalImg, polyWhiteImg],
    imageAlt: 'চারকোল ম্যাট কুরিয়ার পলি ব্যাগ ও সাদা রিলিজ লাইনার ফ্ল্যাপ',
    variants: [
      { id: 'poly-char-10x14-50', sizeLabel: '10×14"', packQuantity: 50, packUnitLabel: '৫০ পিস প্যাক', price: 320, stock: 50 },
      { id: 'poly-char-10x14-100', sizeLabel: '10×14"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 590, stock: 38 },
      { id: 'poly-char-12x16-50', sizeLabel: '12×16"', packQuantity: 50, packUnitLabel: '৫০ পিস প্যাক', price: 410, stock: 25 },
      { id: 'poly-char-12x16-100', sizeLabel: '12×16"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 760, stock: 22 },
      { id: 'poly-char-14x18-100', sizeLabel: '14×18"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 920, stock: 12 },
    ],
  },
  {
    id: 'poly-bag-forest-premium',
    slug: 'forest-green-heavy-poly-mailer',
    isKit: false,
    category: 'courier-poly-bags',
    name: 'ফরেস্ট গ্রিন প্রিমিয়াম পলি মেইলার',
    englishName: 'Forest Green Heavy Poly Mailer',
    shortDesc: 'মসৃণ ম্যাট ফিনিশ ও ৭০ মাইক্রন পুরুত্বের প্রিমিয়াম কুরিয়ার পলি মেইলার।',
    material: '৭০ মাইক্রন হাই-টেনসাইল LDPE, ওয়াটারপ্রুফ ডাবল সাইড ওয়েল্ড',
    suggestedUse: 'ব্র্যান্ডেড বুটিক ড্রেস, শাড়ি, পাঞ্জাবি ও গিফট অ্যাপারেল পাঠানোর জন্য।',
    dimensionsSummary: '10×14", 12×16"',
    unitLabel: 'পিস',
    images: [polyForestImg, polyCharcoalImg],
    imageAlt: 'ফরেস্ট গ্রিন রঙের ম্যাট কুরিয়ার পলি মেইলার ব্যাগের স্তূপ',
    variants: [
      { id: 'poly-forest-10x14-50', sizeLabel: '10×14"', packQuantity: 50, packUnitLabel: '৫০ পিস প্যাক', price: 360, stock: 24 },
      { id: 'poly-forest-10x14-100', sizeLabel: '10×14"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 680, stock: 16 },
      { id: 'poly-forest-12x16-100', sizeLabel: '12×16"', packQuantity: 100, packUnitLabel: '১০০ পিস প্যাক', price: 840, stock: 0 },
    ],
  },

  // =========================================================================
  // 3. KRAFT MAILER BOXES
  // =========================================================================
  {
    id: 'kraft-mailer-box',
    slug: 'standard-kraft-tuck-mailer-box',
    isKit: false,
    category: 'kraft-mailer-boxes',
    name: 'ক্রাফট টাক-টপ মেইলার বক্স',
    englishName: 'Kraft Tuck-Top Mailer Box',
    shortDesc: 'টেপ ছাড়াই সহজে ভাঁজ করে লক করা যায় এমন ই-ফ্লুট ন্যাচারাল ক্রাফট বক্স।',
    material: '৩-প্লাই ই-ফ্লুট ভার্জিন ক্রাফট বোর্ড (GSM ১৮০/১২০/১৫০)',
    suggestedUse: 'স্কিনকেয়ার বোতল, বই, মগ, পারফিউম ও ইলেকট্রনিক্স এক্সেসরিজের জন্য।',
    dimensionsSummary: '7×5×2.5", 9×6×3", 12×9×4"',
    unitLabel: 'পিস',
    images: [mailerKraftImg, mailerGiftImg],
    imageAlt: 'অ্যাসেম্বল করা ন্যাচারাল ক্রাফট মেইলার বক্স এবং ফ্ল্যাট ডাই-কাট শিট',
    variants: [
      { id: 'mailer-7x5x2.5-25', sizeLabel: '7×5×2.5"', packQuantity: 25, packUnitLabel: '২৫ পিস বান্ডেল', price: 525, stock: 34 },
      { id: 'mailer-9x6x3-25', sizeLabel: '9×6×3"', packQuantity: 25, packUnitLabel: '২৫ পিস বান্ডেল', price: 675, stock: 42 },
      { id: 'mailer-9x6x3-50', sizeLabel: '9×6×3"', packQuantity: 50, packUnitLabel: '৫০ পিস বান্ডেল', price: 1280, stock: 20 },
      { id: 'mailer-12x9x4-25', sizeLabel: '12×9×4"', packQuantity: 25, packUnitLabel: '২৫ পিস বান্ডেল', price: 950, stock: 15 },
    ],
  },
  {
    id: 'kraft-square-gift-mailer',
    slug: 'square-kraft-gift-mailer-box',
    isKit: false,
    category: 'kraft-mailer-boxes',
    name: 'স্কয়ার ক্রাফট গিফট মেইলার বক্স',
    englishName: 'Square Kraft Gift Mailer Box',
    shortDesc: 'গিফট হ্যাম্পার, জুয়েলারি সেট ও অর্গানিক ফুড প্যাকের জন্য প্রশস্ত স্কয়ার বক্স।',
    material: 'মজবুত ই-ফ্লুট ডাবল-ওয়াল সাইড লকিং ক্রাফট বোর্ড',
    suggestedUse: 'গিফট কম্বো, ক্যান্ডেল, হানি জার, ওয়ালেট ও ঘড়ি বক্সের জন্য।',
    dimensionsSummary: '8×8×3", 10×10×4"',
    unitLabel: 'পিস',
    images: [mailerGiftImg, mailerKraftImg],
    imageAlt: 'খোলা অবস্থায় স্কয়ার ক্রাফট গিফট মেইলার বক্স যার ভেতরের ফ্লুটেড স্তর স্পষ্ট',
    variants: [
      { id: 'gift-8x8x3-25', sizeLabel: '8×8×3"', packQuantity: 25, packUnitLabel: '২৫ পিস বান্ডেল', price: 750, stock: 26 },
      { id: 'gift-10x10x4-25', sizeLabel: '10×10×4"', packQuantity: 25, packUnitLabel: '২৫ পিস বান্ডেল', price: 975, stock: 14 },
      { id: 'gift-10x10x4-50', sizeLabel: '10×10×4"', packQuantity: 50, packUnitLabel: '৫০ পিস বান্ডেল', price: 1850, stock: 0 },
    ],
  },

  // =========================================================================
  // 4. CORRUGATED CARTONS
  // =========================================================================
  {
    id: 'carton-3ply-standard',
    slug: '3-ply-corrugated-shipping-carton',
    isKit: false,
    category: 'corrugated-cartons',
    name: '৩-প্লাই করোগেটেড শিপিং কার্টন',
    englishName: '3-Ply Corrugated Shipping Carton',
    shortDesc: 'নিয়মিত কুরিয়ার ও হোলসেল পার্সেলের জন্য হালকা কিন্তু টেকসই ৩-প্লাই ব্রাউন কার্টন।',
    material: '৩-প্লাই বি-ফ্লুট করোগেটেড বোর্ড (৫ কেজি পর্যন্ত লোড উপযোগী)',
    suggestedUse: 'জুতা, বই, কিচেন আইটেম ও একাধিক ছোট পার্সেল একসাথে পাঠাতে।',
    dimensionsSummary: '10×8×6", 12×10×8", 16×12×10"',
    unitLabel: 'পিস',
    images: [carton3PlyImg, carton5PlyImg],
    imageAlt: 'টেপ করা ৩-প্লাই ব্রাউন করোগেটেড শিপিং কার্টন ও ফ্ল্যাট ভাঁজ করা কার্টন শিট',
    variants: [
      { id: 'c3-10x8x6-10', sizeLabel: '10×8×6"', packQuantity: 10, packUnitLabel: '১০ পিস প্যাক', price: 380, stock: 35 },
      { id: 'c3-12x10x8-10', sizeLabel: '12×10×8"', packQuantity: 10, packUnitLabel: '১০ পিস প্যাক', price: 520, stock: 29 },
      { id: 'c3-12x10x8-25', sizeLabel: '12×10×8"', packQuantity: 25, packUnitLabel: '২৫ পিস প্যাক', price: 1225, stock: 18 },
      { id: 'c3-16x12x10-10', sizeLabel: '16×12×10"', packQuantity: 10, packUnitLabel: '১০ পিস প্যাক', price: 760, stock: 14 },
    ],
  },
  {
    id: 'carton-5ply-heavy',
    slug: '5-ply-heavy-duty-corrugated-carton',
    isKit: false,
    category: 'corrugated-cartons',
    name: '৫-প্লাই হেভি-ডিউটি শিপিং কার্টন',
    englishName: '5-Ply Heavy Duty Shipping Carton',
    shortDesc: 'দূরপাল্লার কুরিয়ার ও ভারী পণ্যের চাপ সামলানোর জন্য ডাবল-ওয়াল ৫-প্লাই কার্টন।',
    material: '৫-প্লাই BC ডাবল-ওয়াল করোগেটেড বোর্ড (১৫+ কেজি লোড ধারণক্ষমতা)',
    suggestedUse: 'কাঁচের সামগ্রী, ক্রোকারিজ, অলিভ অয়েল/মধুর জার ও বাল্ক স্টক ট্রান্সফার।',
    dimensionsSummary: '14×10×8", 18×14×12"',
    unitLabel: 'পিস',
    images: [carton5PlyImg, carton3PlyImg],
    imageAlt: 'পুরু ডাবল-ওয়াল ৫-প্লাই করোগেটেড শিপিং কার্টন ও ফ্ল্যাট শিট স্ট্যাক',
    variants: [
      { id: 'c5-14x10x8-10', sizeLabel: '14×10×8"', packQuantity: 10, packUnitLabel: '১০ পিস প্যাক', price: 780, stock: 21 },
      { id: 'c5-18x14x12-10', sizeLabel: '18×14×12"', packQuantity: 10, packUnitLabel: '১০ পিস প্যাক', price: 1180, stock: 12 },
      { id: 'c5-18x14x12-25', sizeLabel: '18×14×12"', packQuantity: 25, packUnitLabel: '২৫ পিস প্যাক', price: 2800, stock: 6 },
    ],
  },

  // =========================================================================
  // 5. BUBBLE WRAP
  // =========================================================================
  {
    id: 'bubble-wrap-single',
    slug: 'single-layer-air-bubble-wrap-roll',
    isKit: false,
    category: 'bubble-wrap',
    name: 'সিঙ্গেল-লেয়ার এয়ার বাবল র‍্যাপ রোল',
    englishName: 'Single-Layer Bubble Wrap Roll',
    shortDesc: 'স্বচ্ছ ১০মিমি এয়ার বাবল রোল যা বক্সের ভেতরের খালি জায়গা ও ধাক্কা সামলায়।',
    material: 'ভার্জিন LDPE পলিথিন এয়ার-ফিল্ড বাবল ফিল্ম (১০ মিমি বাবল)',
    suggestedUse: 'কসমেটিকস, পারফিউম, মোবাইল এক্সেসরিজ, সিরামিক মগ ও ঘড়ি মোড়ানোর জন্য।',
    dimensionsSummary: '12"×25m, 20"×25m',
    unitLabel: 'রোল',
    images: [bubbleWrapImg, bubbleDoubleImg],
    imageAlt: 'পরিষ্কার সিঙ্গেল-লেয়ার এয়ার বাবল র‍্যাপের রোল',
    variants: [
      { id: 'bw-12x25-1', sizeLabel: '12"×25m', packQuantity: 1, packUnitLabel: '১ রোল', price: 320, stock: 40 },
      { id: 'bw-20x25-1', sizeLabel: '20"×25m', packQuantity: 1, packUnitLabel: '১ রোল', price: 510, stock: 28 },
      { id: 'bw-20x25-2', sizeLabel: '20"×25m', packQuantity: 2, packUnitLabel: '২ রোল প্যাক', price: 980, stock: 16 },
    ],
  },
  {
    id: 'bubble-wrap-double',
    slug: 'double-layer-heavy-bubble-wrap-roll',
    isKit: false,
    category: 'bubble-wrap',
    name: 'ডাবল-লেয়ার হেভি বাবল র‍্যাপ রোল',
    englishName: 'Double-Layer Heavy Bubble Wrap',
    shortDesc: 'দুই স্তরের ল্যামিনেটেড বাবল ফিল্ম—দূরবর্তী জেলায় ভঙ্গুর পণ্য পাঠানোর বাড়তি নিরাপত্তা।',
    material: 'ডাবল-লেয়ার ল্যামিনেটেড LDPE (দুই দিকেই মসৃণ স্তর, উচ্চ চাপ প্রতিরোধী)',
    suggestedUse: 'কাঁচের জার, ল্যাপটপ/ইলেকট্রনিক্স, ক্রোকারিজ ও আয়না প্যাকিংয়ের জন্য।',
    dimensionsSummary: '12"×25m, 24"×25m',
    unitLabel: 'রোল',
    images: [bubbleDoubleImg, bubbleWrapImg],
    imageAlt: 'দুটি ডাবল-লেয়ার হেভি এয়ার বাবল র‍্যাপ রোল',
    variants: [
      { id: 'bwd-12x25-1', sizeLabel: '12"×25m', packQuantity: 1, packUnitLabel: '১ রোল', price: 460, stock: 22 },
      { id: 'bwd-24x25-1', sizeLabel: '24"×25m', packQuantity: 1, packUnitLabel: '১ রোল', price: 850, stock: 11 },
    ],
  },

  // =========================================================================
  // 6. PACKING TAPE
  // =========================================================================
  {
    id: 'clear-bopp-tape',
    slug: 'clear-bopp-packing-tape',
    isKit: false,
    category: 'packing-tape',
    name: 'ক্লিয়ার BOPP প্যাকিং টেপ',
    englishName: 'Clear BOPP Packing Tape',
    shortDesc: 'শক্তিশালী অ্যাক্রিলিক আঠাসহ ২ ইঞ্চি স্বচ্ছ প্যাকিং টেপ যা সহজে খুলে যায় না।',
    material: '৪৫ মাইক্রন BOPP ফিল্ম ও হাই-ট্যাক ওয়াটার-বেসড অ্যাক্রিলিক অ্যাডহেসিভ',
    suggestedUse: 'কার্টন সিল করা, মেইলার বক্স ও ঠিকানার স্লিপ সুরক্ষিত করার জন্য।',
    dimensionsSummary: '2"×65m (৪৮ মিমি × ৬৫ মিটার)',
    unitLabel: 'রোল',
    images: [tapeClearImg, tapeKraftImg],
    imageAlt: 'স্বচ্ছ ক্লিয়ার BOPP প্যাকিং টেপের রোল',
    variants: [
      { id: 'tape-clear-6', sizeLabel: '2"×65m', packQuantity: 6, packUnitLabel: '৬ রোল প্যাক', price: 390, stock: 55 },
      { id: 'tape-clear-12', sizeLabel: '2"×65m', packQuantity: 12, packUnitLabel: '১২ রোল প্যাক', price: 740, stock: 34 },
    ],
  },
  {
    id: 'kraft-paper-tape',
    slug: 'kraft-paper-packing-tape',
    isKit: false,
    category: 'packing-tape',
    name: 'ব্রাউন ক্রাফট পেপার প্যাকিং টেপ',
    englishName: 'Kraft Paper Packing Tape',
    shortDesc: 'ক্রাফট বক্সের রঙের সাথে মানানসই ম্যাট ব্রাউন সেলফ-অ্যাডহেসিভ পেপার টেপ।',
    material: 'সেলফ-অ্যাডহেসিভ রাবার-গ্লু ক্রাফট পেপার (হাত দিয়েই ছিঁড়ে লাগানো যায়)',
    suggestedUse: 'ক্রাফট মেইলার ও গিফট কার্টনে পরিপাটি ও পরিবেশবান্ধব ফিনিশের জন্য।',
    dimensionsSummary: '2"×50m (৪৮ মিমি × ৫০ মিটার)',
    unitLabel: 'রোল',
    images: [tapeKraftImg, tapeClearImg],
    imageAlt: 'ব্রাউন ক্রাফট পেপার প্যাকিং টেপের রোল',
    variants: [
      { id: 'tape-kraft-3', sizeLabel: '2"×50m', packQuantity: 3, packUnitLabel: '৩ রোল প্যাক', price: 330, stock: 26 },
      { id: 'tape-kraft-6', sizeLabel: '2"×50m', packQuantity: 6, packUnitLabel: '৬ রোল প্যাক', price: 630, stock: 18 },
    ],
  },

  // =========================================================================
  // 7. SHIPPING LABELS
  // =========================================================================
  {
    id: 'thermal-shipping-labels',
    slug: '4x6-thermal-shipping-label-roll',
    isKit: false,
    category: 'shipping-labels',
    name: '৪×৬ থার্মাল শিপিং লেবেল রোল',
    englishName: '4×6" Direct Thermal Shipping Labels',
    shortDesc: 'কালি ছাড়াই থার্মাল প্রিন্টারে ঝকঝকে বারকোড ও ইনভয়েস প্রিন্টের জন্য পারফোরেটেড লেবেল।',
    material: 'পানি ও দাগ প্রতিরোধী টপ-কোটেড ডিরেক্ট থার্মাল স্টিকার পেপার',
    suggestedUse: 'Steadfast, Pathao, RedX ও নিজস্ব কুরিয়ার স্লিপ প্রিন্ট করার জন্য।',
    dimensionsSummary: '4×6" (১০০×১৫০ মিমি)',
    unitLabel: 'লেবেল',
    images: [labelsThermalImg, labelsStripImg],
    imageAlt: '৪×৬ ইঞ্চি সাদা থার্মাল শিপিং লেবেল রোল',
    variants: [
      { id: 'lbl-therm-500', sizeLabel: '4×6" (1 Roll)', packQuantity: 500, packUnitLabel: '৫০০ লেবেল (১ রোল)', price: 420, stock: 48 },
      { id: 'lbl-therm-1000', sizeLabel: '4×6" (2 Rolls)', packQuantity: 1000, packUnitLabel: '১০০০ লেবেল (২ রোল)', price: 790, stock: 25 },
    ],
  },
  {
    id: 'parcel-seal-fragile-labels',
    slug: 'parcel-seal-and-fragile-label-pack',
    isKit: false,
    category: 'shipping-labels',
    name: 'পার্সেল অ্যাড্রেস ও ফ্র্যাজাইল লেবেল প্যাক',
    englishName: 'Parcel Address & Seal Label Pack',
    shortDesc: 'হাতে লেখা বা স্ট্যাম্প করার উপযোগী ম্যাট সাদা অ্যাড্রেস লেবেল ও বক্স সিল স্টিকার।',
    material: 'ম্যাট রাইটেবল উড-ফ্রি স্টিকার পেপার, শক্তিশালী পার্মানেন্ট গ্লু',
    suggestedUse: 'প্রিন্টার ছাড়া হাতে ঠিকানা লেখা সেলার এবং ভঙ্গুর পার্সেল চিহ্নিত করতে।',
    dimensionsSummary: '3×5" ও ৩×২" মিক্সড শিট/রোল',
    unitLabel: 'লেবেল',
    images: [labelsStripImg, labelsThermalImg],
    imageAlt: 'ম্যাট সাদা পার্সেল অ্যাড্রেস লেবেল স্ট্রিপ ও রোল',
    variants: [
      { id: 'lbl-strip-250', sizeLabel: '3×5"', packQuantity: 250, packUnitLabel: '২৫০ পিস প্যাক', price: 180, stock: 65 },
      { id: 'lbl-strip-500', sizeLabel: '3×5"', packQuantity: 500, packUnitLabel: '৫০০ পিস প্যাক', price: 330, stock: 40 },
    ],
  },
];

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getVariantById(product, variantId) {
  if (!product) return null;
  return product.variants.find((v) => v.id === variantId) || product.variants[0];
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function formatBDT(amount) {
  const num = Number(amount) || 0;
  return `৳${num.toLocaleString('en-US')}`;
}
