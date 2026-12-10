export const BOOK =
  "https://www.swiftbook.io/inst/#/home?propertyId=303NTAjzRYFgNjX49Tl2O3&JDRN=Y&PackageID=636600000000001,636600000000005,636600000000006,636600000000007,636600000000004,636600000000008&minNight=2&gsId=303NTAjzRYFgNjX49Tl2O3";
export const EMAIL = "reservations@ayurvedagrambali.com";
export const PHONES = ["+62 878 5950 9999", "+91 99727 34245", "+62 878 6177 5000"];
export const ADDRESS = "Jl Raya Kendran No 1, Banjar Kepitu, Tegallalang, Gianyar, Bali 80561";
export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/ayurvedagrambali/" },
  { label: "Facebook", href: "https://www.facebook.com/ayurvedagrambali" },
  { label: "YouTube", href: "https://www.youtube.com/@ayurvedagrambali" },
];
export const TRIPADVISOR =
  "https://www.tripadvisor.com/Hotel_Review-g608497-d1754682-Reviews-Ayurvedagram_Bali-Tegalalang_Gianyar_Regency_Bali.html";

export const NAV = [
  { id: "about", label: "About" },
  { id: "packages", label: "Packages" },
  { id: "treatments", label: "Treatments" },
  { id: "rooms", label: "Rooms" },
  { id: "contact", label: "Contact" },
];

export const FACILITIES = [
  { img: "pavilion", name: "Jeevanam community centre" },
  { img: "yoga-trio", name: "Yogashala" },
  { img: "meditation", name: "Buddha meditation circle" },
  { img: "hero-pool", name: "Infinity pool" },
  { img: "sound-healing", name: "Sanjeevini therapy centre" },
  { img: "garden", name: "Gardening & walking path" },
  { img: "doctor-chef", name: "Farm-to-table restaurant" },
];

export type Pkg = { name: string; img: string; line: string; group: string };
export const PACKAGES: Pkg[] = [
  { name: "Panchakarma", img: "pkg-panchakarma", line: "The classical five-fold Ayurvedic detox.", group: "Detox" },
  { name: "Autoimmune Disorders", img: "pkg-autoimmune", line: "Calm inflammation, restore balance.", group: "Healing" },
  { name: "Gut Health", img: "oil-hands", line: "Rebuild digestion from the root.", group: "Healing" },
  { name: "Metabolic Disorder", img: "spices", line: "Reset sugar, weight and energy.", group: "Healing" },
  { name: "Weight Loss", img: "yoga-trio", line: "Lighter body, lasting habits.", group: "Healing" },
  { name: "Stress Management", img: "meditation", line: "Unwind the nervous system.", group: "Mind" },
  { name: "Sleep Management", img: "suite-bed", line: "Deep, natural, restful sleep.", group: "Mind" },
  { name: "Mental Wellness", img: "forest-breath", line: "Clarity, calm and steadiness.", group: "Mind" },
  { name: "Women's Health", img: "smiles", line: "Hormonal and reproductive care.", group: "Healing" },
  { name: "Skin Health", img: "t-powder", line: "Radiance that starts within.", group: "Beauty" },
  { name: "Beauty from Within", img: "t-pack", line: "Ayurvedic rituals for skin and hair.", group: "Beauty" },
  { name: "Pain Management", img: "t-abhyanga", line: "Relief without dependence.", group: "Healing" },
  { name: "Spine & Joint Care", img: "yoga-assist", line: "Mobility, strength, ease.", group: "Healing" },
  { name: "Post Surgery Care", img: "t-poultice", line: "Gentle, guided recovery.", group: "Recovery" },
  { name: "Post Cancer Care", img: "garden", line: "Restore strength and immunity.", group: "Recovery" },
  { name: "Geriatric Care", img: "walking-path", line: "Vitality in every season of life.", group: "Recovery" },
  { name: "Eating Disorders", img: "herbs", line: "A kinder relationship with food.", group: "Mind" },
  { name: "Digital Detox Retreat", img: "rice-terrace", line: "Switch off. Tune in.", group: "Retreat" },
  { name: "Detox & Rejuvenation", img: "shirodhara", line: "Cleanse, nourish, renew.", group: "Retreat" },
  { name: "Yoga & Mindfulness", img: "meditation-solo", line: "Daily practice in the jungle.", group: "Retreat" },
];

export type Treatment = { name: string; img: string; cat: string; line: string };
export const TREATMENTS: Treatment[] = [
  { name: "Abhyanga", img: "t-abhyanga", cat: "Massages", line: "Synchronised four-hand medicated oil massage." },
  { name: "Shirodhara", img: "t-shirodhara", cat: "Others", line: "A steady stream of warm oil over the forehead." },
  { name: "Herbal Poultice Massage", img: "t-poultice", cat: "Massages", line: "Warm herb bundles that ease muscles and joints." },
  { name: "Medicated Rice Bath", img: "t-rice", cat: "Massages", line: "Rice cooked in herbal milk, massaged onto the body." },
  { name: "Shirovasti", img: "t-head", cat: "Others", line: "Warm oil held over the head to quiet the mind." },
  { name: "Dry Herbal Powder Rub", img: "t-powder", cat: "Rubs", line: "Udwartanam: stimulating, toning, detoxifying." },
  { name: "Herbs & Oil Paste Rub", img: "t-massage", cat: "Rubs", line: "Nourishing herbal pastes worked into the skin." },
  { name: "Medicated Herbal Pack", img: "t-pack", cat: "Others", line: "Cooling herbal packs for skin and tissue." },
  { name: "Herbal Topical Application", img: "oil-hands", cat: "Others", line: "Targeted herbal remedies for local relief." },
  { name: "Steam Bath", img: "t-oil", cat: "Others", line: "Herbal steam that opens channels and releases toxins." },
  { name: "Vasti", img: "shirodhara-drip", cat: "Others", line: "Medicated enemas, the heart of Panchakarma." },
  { name: "Ayurvedic Nutrition", img: "herbs", cat: "Nutrition", line: "Farm-to-table meals tuned to your dosha." },
  { name: "Yoga", img: "yoga-assist", cat: "Yoga", line: "Three guided sessions every day." },
  { name: "Meditation", img: "meditation", cat: "Meditation", line: "Stillness in the Buddha meditation circle." },
];

export const ROOMS = [
  { name: "Luxury Villa Room", img: "room-villa", size: "125 m²", units: "4 villas", line: "Our most spacious retreat, with a lounge, four-poster bed and garden calm." },
  { name: "The Nature Suite", img: "swan-bed", size: "50 m²", units: "1 suite", line: "A private deck that opens onto the jungle." },
  { name: "Premier Pool Room", img: "room-pool", size: "35 m²", units: "10 rooms", line: "Step out of bed and into your own private pool." },
  { name: "Deluxe Terrace Room", img: "room-terrace", size: "35 m²", units: "10 rooms", line: "A private terrace looking over the paddy fields." },
];

export const STATS = [
  { n: 100, label: "calmer, less stressed" },
  { n: 90, label: "brighter, focused mind" },
  { n: 90, label: "improved digestion" },
  { n: 85, label: "less anxiety" },
  { n: 85, label: "better sleep" },
  { n: 80, label: "weight reduction" },
  { n: 72, label: "improved bio-markers" },
  { n: 60, label: "less prescription medication" },
];
