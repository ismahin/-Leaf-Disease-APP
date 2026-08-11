import type { Language } from './translations';

export type DiseaseInfo = {
  modelLabel: string;
  displayName: string;
  remedy: string[];
  prevention: string[];
};

type Advice = Pick<DiseaseInfo, 'remedy' | 'prevention'>;
type LocalizedAdvice = Record<Language, Advice>;

const PROFILES = {
  appleScab: {
    en: { remedy: ['Remove infected leaves and fruit; use a locally approved apple-scab fungicide if disease is active.'], prevention: ['Rake fallen leaves, prune for airflow, choose resistant cultivars, and begin protection early in wet spring weather.'] },
    bn: { remedy: ['আক্রান্ত পাতা ও ফল সরিয়ে ফেলুন; রোগ সক্রিয় থাকলে অনুমোদিত আপেল স্ক্যাব ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['ঝরা পাতা পরিষ্কার করুন, বাতাস চলাচলের জন্য ছাঁটাই করুন, প্রতিরোধী জাত নিন এবং ভেজা বসন্তে আগেই সুরক্ষা শুরু করুন।'] },
  },
  appleBlackRot: {
    en: { remedy: ['Prune out cankers and dead wood, remove mummified fruit, and destroy infected material away from the orchard.'], prevention: ['Disinfect pruning tools, remove fire-blight strikes promptly, and protect fruit with locally approved products when needed.'] },
    bn: { remedy: ['ক্যানকার ও মরা ডাল ছেঁটে ফেলুন, শুকনো মমি ফল সরান এবং আক্রান্ত অংশ বাগান থেকে দূরে নষ্ট করুন।'], prevention: ['ছাঁটাইয়ের যন্ত্র জীবাণুমুক্ত করুন, ফায়ার ব্লাইট আক্রান্ত অংশ দ্রুত সরান এবং প্রয়োজনে অনুমোদিত পণ্য দিয়ে ফল রক্ষা করুন।'] },
  },
  cedarAppleRust: {
    en: { remedy: ['Remove badly affected leaves and use an approved protective fungicide during the spring infection period if necessary.'], prevention: ['Plant resistant apples and, where practical, keep susceptible juniper or cedar hosts away from the orchard.'] },
    bn: { remedy: ['অতিরিক্ত আক্রান্ত পাতা সরান এবং প্রয়োজনে বসন্তের সংক্রমণকালে অনুমোদিত প্রতিরোধমূলক ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['প্রতিরোধী আপেল জাত লাগান এবং সম্ভব হলে সংবেদনশীল জুনিপার বা সিডার গাছ বাগান থেকে দূরে রাখুন।'] },
  },
  healthy: {
    en: { remedy: ['No disease treatment is needed; continue normal crop care and monitor for changes.'], prevention: ['Use clean tools, balanced watering and nutrition, good airflow, and inspect both sides of leaves regularly.'] },
    bn: { remedy: ['রোগের চিকিৎসা প্রয়োজন নেই; স্বাভাবিক পরিচর্যা চালিয়ে যান এবং নতুন পরিবর্তন লক্ষ্য করুন।'], prevention: ['পরিষ্কার যন্ত্রপাতি, সুষম পানি ও পুষ্টি, ভালো বাতাস চলাচল বজায় রাখুন এবং পাতার দুই পাশ নিয়মিত দেখুন।'] },
  },
  powderyMildew: {
    en: { remedy: ['Remove heavily infected leaves and apply an approved sulfur, potassium-bicarbonate, or other labeled mildew product if needed.'], prevention: ['Space and prune plants for airflow, avoid excess nitrogen, and choose resistant varieties where available.'] },
    bn: { remedy: ['অতিরিক্ত আক্রান্ত পাতা সরান এবং প্রয়োজনে অনুমোদিত সালফার, পটাশিয়াম বাইকার্বোনেট বা অন্য লেবেলযুক্ত পণ্য ব্যবহার করুন।'], prevention: ['বাতাস চলাচলের জন্য দূরত্ব ও ছাঁটাই বজায় রাখুন, অতিরিক্ত নাইট্রোজেন এড়ান এবং সম্ভব হলে প্রতিরোধী জাত নিন।'] },
  },
  grayLeafSpot: {
    en: { remedy: ['Remove badly infected corn residue and use a labeled foliar fungicide only when disease pressure and crop value justify it.'], prevention: ['Rotate crops, manage residue, improve airflow, and select hybrids rated resistant to gray leaf spot.'] },
    bn: { remedy: ['অতিরিক্ত আক্রান্ত ভুট্টার অবশিষ্টাংশ সরান এবং রোগের চাপ বেশি হলে কেবল লেবেলযুক্ত পাতার ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['ফসল পর্যায়ক্রমে চাষ, অবশিষ্টাংশ ব্যবস্থাপনা ও বাতাস চলাচল উন্নত করুন এবং প্রতিরোধী হাইব্রিড নিন।'] },
  },
  commonRust: {
    en: { remedy: ['Most corn rust needs no treatment; for severe early infection, consult local guidance about a labeled fungicide.'], prevention: ['Plant resistant hybrids promptly and avoid very late planting where common rust is frequent.'] },
    bn: { remedy: ['ভুট্টার সাধারণ মরিচায় বেশিরভাগ সময় চিকিৎসা লাগে না; শুরুতেই তীব্র হলে অনুমোদিত ছত্রাকনাশক সম্পর্কে স্থানীয় পরামর্শ নিন।'], prevention: ['প্রতিরোধী হাইব্রিড সময়মতো লাগান এবং রোগপ্রবণ এলাকায় খুব দেরিতে বপন এড়িয়ে চলুন।'] },
  },
  northernLeafBlight: {
    en: { remedy: ['Remove infected residue after harvest; severe early disease may require a locally approved corn fungicide.'], prevention: ['Use resistant hybrids, rotate away from corn, and manage infected residue to reduce carryover.'] },
    bn: { remedy: ['ফসল কাটার পর আক্রান্ত অবশিষ্টাংশ সরান; শুরুতেই তীব্র রোগে অনুমোদিত ভুট্টার ছত্রাকনাশক লাগতে পারে।'], prevention: ['প্রতিরোধী হাইব্রিড ব্যবহার করুন, ভুট্টার বদলে অন্য ফসল চাষ করুন এবং আক্রান্ত অবশিষ্টাংশ ব্যবস্থাপনা করুন।'] },
  },
  grapeBlackRot: {
    en: { remedy: ['Remove mummified berries and infected clusters; use a labeled grape fungicide during susceptible growth stages if needed.'], prevention: ['Prune for a dry, open canopy, remove old fruit and vines, and keep weeds controlled beneath vines.'] },
    bn: { remedy: ['শুকনো মমি ফল ও আক্রান্ত গুচ্ছ সরান; প্রয়োজনে সংবেদনশীল বৃদ্ধির সময় লেবেলযুক্ত আঙুরের ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['গাছের ছাউনি খোলা ও শুকনো রাখতে ছাঁটাই করুন, পুরোনো ফল-লতা সরান এবং লতার নিচে আগাছা দমন করুন।'] },
  },
  esca: {
    en: { remedy: ['There is no reliable cure; prune diseased wood in dry weather and remove severely declining vines.'], prevention: ['Avoid large pruning wounds, disinfect tools, protect wounds, and use healthy certified planting material.'] },
    bn: { remedy: ['নির্ভরযোগ্য নিরাময় নেই; শুকনো আবহাওয়ায় আক্রান্ত কাঠ ছাঁটাই করুন এবং গুরুতর দুর্বল লতা সরিয়ে ফেলুন।'], prevention: ['বড় ছাঁটাই ক্ষত এড়ান, যন্ত্র জীবাণুমুক্ত করুন, ক্ষত রক্ষা করুন এবং প্রত্যয়িত সুস্থ চারা ব্যবহার করুন।'] },
  },
  grapeLeafBlight: {
    en: { remedy: ['Remove infected leaves and old vine debris; apply a locally approved grape fungicide if spotting is progressing.'], prevention: ['Improve canopy airflow, avoid overhead irrigation, control weeds, and maintain orchard sanitation.'] },
    bn: { remedy: ['আক্রান্ত পাতা ও পুরোনো লতার অংশ সরান; দাগ বাড়তে থাকলে অনুমোদিত আঙুরের ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['ছাউনিতে বাতাস চলাচল বাড়ান, ওপর থেকে পানি দেওয়া এড়ান, আগাছা দমন ও বাগান পরিষ্কার রাখুন।'] },
  },
  citrusGreening: {
    en: { remedy: ['There is no cure; report suspected trees locally, then remove confirmed infected trees and manage Asian citrus psyllids.'], prevention: ['Plant certified disease-free trees, inspect new growth, control psyllids, and do not move unverified citrus plants.'] },
    bn: { remedy: ['এই রোগের নিরাময় নেই; সন্দেহভাজন গাছ স্থানীয় কর্তৃপক্ষকে জানান, নিশ্চিত আক্রান্ত গাছ সরান এবং সাইট্রাস সাইলিড দমন করুন।'], prevention: ['প্রত্যয়িত রোগমুক্ত চারা লাগান, নতুন কুঁড়ি পরীক্ষা করুন, সাইলিড দমন করুন এবং অনির্ভরযোগ্য সাইট্রাস চারা স্থানান্তর করবেন না।'] },
  },
  bacterialSpot: {
    en: { remedy: ['Remove badly infected leaves without handling wet plants; use an approved copper-based product only as its label directs.'], prevention: ['Use clean seed or transplants, rotate crops, water at soil level, improve airflow, and disinfect tools.'] },
    bn: { remedy: ['ভেজা গাছ না ধরে অতিরিক্ত আক্রান্ত পাতা সরান; অনুমোদিত কপারভিত্তিক পণ্য কেবল লেবেল অনুযায়ী ব্যবহার করুন।'], prevention: ['পরিষ্কার বীজ বা চারা নিন, ফসল পর্যায়ক্রমে চাষ করুন, গোড়ায় পানি দিন, বাতাস চলাচল বাড়ান ও যন্ত্র জীবাণুমুক্ত করুন।'] },
  },
  earlyBlight: {
    en: { remedy: ['Remove infected lower leaves and debris, add mulch, and use a labeled fungicide if disease continues to spread.'], prevention: ['Rotate related crops, use healthy planting material, improve airflow, and keep foliage dry.'] },
    bn: { remedy: ['আক্রান্ত নিচের পাতা ও আবর্জনা সরিয়ে মালচ দিন; রোগ ছড়াতে থাকলে লেবেলযুক্ত ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['সম্পর্কিত ফসল পর্যায়ক্রমে চাষ করুন, সুস্থ চারা নিন, বাতাস চলাচল বাড়ান এবং পাতা শুকনো রাখুন।'] },
  },
  lateBlight: {
    en: { remedy: ['Remove and securely discard heavily infected plants; protect nearby plants with a locally approved late-blight product.'], prevention: ['Use healthy seed or transplants, remove volunteer hosts, provide spacing, and monitor closely in cool humid weather.'] },
    bn: { remedy: ['অতিরিক্ত আক্রান্ত গাছ তুলে নিরাপদে ফেলে দিন; পাশের গাছ অনুমোদিত লেট ব্লাইট পণ্য দিয়ে রক্ষা করুন।'], prevention: ['সুস্থ বীজ বা চারা নিন, স্বতঃস্ফূর্ত বাহক গাছ সরান, দূরত্ব রাখুন এবং ঠান্ডা-আর্দ্র আবহাওয়ায় নজর দিন।'] },
  },
  leafMold: {
    en: { remedy: ['Remove affected leaves, lower humidity, increase ventilation, and use a labeled fungicide if infection persists.'], prevention: ['Choose resistant varieties, avoid crowding, water at soil level early in the day, and keep foliage dry.'] },
    bn: { remedy: ['আক্রান্ত পাতা সরান, আর্দ্রতা কমান, বাতাস চলাচল বাড়ান এবং রোগ থাকলে লেবেলযুক্ত ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['প্রতিরোধী জাত নিন, গাছ ঘন করবেন না, সকালে গোড়ায় পানি দিন এবং পাতা শুকনো রাখুন।'] },
  },
  septoria: {
    en: { remedy: ['Remove infected lower leaves and debris, mulch the soil, and use a protective labeled fungicide if spots move upward.'], prevention: ['Rotate crops, control host weeds, stake plants for airflow, and avoid overhead irrigation.'] },
    bn: { remedy: ['আক্রান্ত নিচের পাতা ও আবর্জনা সরিয়ে মাটিতে মালচ দিন; দাগ ওপরে উঠলে প্রতিরোধমূলক লেবেলযুক্ত ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['ফসল পর্যায়ক্রমে চাষ, বাহক আগাছা দমন, বাতাস চলাচলের জন্য গাছ বাঁধা এবং ওপর থেকে পানি দেওয়া এড়ান।'] },
  },
  mites: {
    en: { remedy: ['Rinse leaf undersides, remove heavily infested leaves, and use labeled insecticidal soap or horticultural oil if needed.'], prevention: ['Keep plants evenly watered, reduce dust, inspect leaf undersides, and protect beneficial predators.'] },
    bn: { remedy: ['পাতার নিচে পানি দিয়ে ধুয়ে অতিরিক্ত আক্রান্ত পাতা সরান; প্রয়োজনে লেবেলযুক্ত কীটনাশক সাবান বা উদ্যানতাত্ত্বিক তেল দিন।'], prevention: ['নিয়মিত পানি দিন, ধুলো কমান, পাতার নিচে পরীক্ষা করুন এবং উপকারী শিকারি পোকা রক্ষা করুন।'] },
  },
  targetSpot: {
    en: { remedy: ['Remove infected leaves and residue, improve airflow, and use a locally approved tomato fungicide if disease advances.'], prevention: ['Use clean seed and transplants, rotate crops, remove volunteers, and avoid long periods of leaf wetness.'] },
    bn: { remedy: ['আক্রান্ত পাতা ও অবশিষ্টাংশ সরান, বাতাস চলাচল বাড়ান এবং রোগ বাড়লে অনুমোদিত টমেটো ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['পরিষ্কার বীজ ও চারা নিন, ফসল পর্যায়ক্রমে চাষ করুন, স্বতঃস্ফূর্ত গাছ সরান এবং দীর্ঘ সময় পাতা ভেজা রাখবেন না।'] },
  },
  tylcv: {
    en: { remedy: ['There is no cure; remove infected plants early and manage whiteflies with exclusion or locally approved labeled products.'], prevention: ['Use resistant varieties and virus-free transplants, control host weeds and whiteflies, and isolate new plants.'] },
    bn: { remedy: ['নিরাময় নেই; আক্রান্ত গাছ দ্রুত সরান এবং জাল বা অনুমোদিত লেবেলযুক্ত পণ্য দিয়ে সাদা মাছি দমন করুন।'], prevention: ['প্রতিরোধী জাত ও ভাইরাসমুক্ত চারা নিন, বাহক আগাছা ও সাদা মাছি দমন করুন এবং নতুন গাছ আলাদা রাখুন।'] },
  },
  mosaic: {
    en: { remedy: ['There is no cure; remove infected plants and disinfect hands, tools, stakes, and containers after contact.'], prevention: ['Use certified clean seed and resistant varieties, remove host weeds, and avoid handling plants after touching tobacco.'] },
    bn: { remedy: ['নিরাময় নেই; আক্রান্ত গাছ সরান এবং স্পর্শের পর হাত, যন্ত্র, খুঁটি ও পাত্র জীবাণুমুক্ত করুন।'], prevention: ['প্রত্যয়িত পরিষ্কার বীজ ও প্রতিরোধী জাত নিন, বাহক আগাছা সরান এবং তামাক ধরার পর গাছ স্পর্শ করবেন না।'] },
  },
  leafScorch: {
    en: { remedy: ['Remove infected strawberry leaves after harvest and use a labeled fungicide only if local disease pressure warrants it.'], prevention: ['Start with clean plants, renovate beds, maintain spacing, avoid overhead irrigation, and remove old leaf debris.'] },
    bn: { remedy: ['ফসলের পর আক্রান্ত স্ট্রবেরি পাতা সরান এবং স্থানীয় রোগচাপ বেশি হলে কেবল লেবেলযুক্ত ছত্রাকনাশক ব্যবহার করুন।'], prevention: ['পরিষ্কার চারা নিন, বেড নবায়ন ও দূরত্ব বজায় রাখুন, ওপর থেকে পানি এড়ান এবং পুরোনো পাতা সরান।'] },
  },
} satisfies Record<string, LocalizedAdvice>;

type ProfileKey = keyof typeof PROFILES;
type ClassDefinition = readonly [modelLabel: string, englishName: string, banglaName: string, profile: ProfileKey];

export const HARIMITRA_CLASSES: ClassDefinition[] = [
  ['Apple___Apple_scab', 'Apple — Apple Scab', 'আপেল — আপেল স্ক্যাব', 'appleScab'],
  ['Apple___Black_rot', 'Apple — Black Rot', 'আপেল — ব্ল্যাক রট', 'appleBlackRot'],
  ['Apple___Cedar_apple_rust', 'Apple — Cedar Apple Rust', 'আপেল — সিডার আপেল রাস্ট', 'cedarAppleRust'],
  ['Apple___healthy', 'Apple — Healthy', 'আপেল — সুস্থ', 'healthy'],
  ['Blueberry___healthy', 'Blueberry — Healthy', 'ব্লুবেরি — সুস্থ', 'healthy'],
  ['Cherry_(including_sour)___Powdery_mildew', 'Cherry (Including Sour) — Powdery Mildew', 'চেরি (টক চেরিসহ) — পাউডারি মিলডিউ', 'powderyMildew'],
  ['Cherry_(including_sour)___healthy', 'Cherry (Including Sour) — Healthy', 'চেরি (টক চেরিসহ) — সুস্থ', 'healthy'],
  ['Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot', 'Corn — Cercospora Leaf Spot / Gray Leaf Spot', 'ভুট্টা — সারকোস্পোরা বা ধূসর পাতার দাগ', 'grayLeafSpot'],
  ['Corn_(maize)___Common_rust_', 'Corn — Common Rust', 'ভুট্টা — কমন রাস্ট', 'commonRust'],
  ['Corn_(maize)___Northern_Leaf_Blight', 'Corn — Northern Leaf Blight', 'ভুট্টা — নর্দার্ন লিফ ব্লাইট', 'northernLeafBlight'],
  ['Corn_(maize)___healthy', 'Corn — Healthy', 'ভুট্টা — সুস্থ', 'healthy'],
  ['Grape___Black_rot', 'Grape — Black Rot', 'আঙুর — ব্ল্যাক রট', 'grapeBlackRot'],
  ['Grape___Esca_(Black_Measles)', 'Grape — Esca (Black Measles)', 'আঙুর — এসকা (ব্ল্যাক মিজলস)', 'esca'],
  ['Grape___Leaf_blight_(Isariopsis_Leaf_Spot)', 'Grape — Leaf Blight (Isariopsis Leaf Spot)', 'আঙুর — লিফ ব্লাইট (আইসারিওপসিস পাতার দাগ)', 'grapeLeafBlight'],
  ['Grape___healthy', 'Grape — Healthy', 'আঙুর — সুস্থ', 'healthy'],
  ['Orange___Haunglongbing_(Citrus_greening)', 'Orange — Huanglongbing (Citrus Greening)', 'কমলা — হুয়াংলংবিং (সাইট্রাস গ্রিনিং)', 'citrusGreening'],
  ['Peach___Bacterial_spot', 'Peach — Bacterial Spot', 'পিচ — ব্যাকটেরিয়াল স্পট', 'bacterialSpot'],
  ['Peach___healthy', 'Peach — Healthy', 'পিচ — সুস্থ', 'healthy'],
  ['Pepper,_bell___Bacterial_spot', 'Bell Pepper — Bacterial Spot', 'ক্যাপসিকাম — ব্যাকটেরিয়াল স্পট', 'bacterialSpot'],
  ['Pepper,_bell___healthy', 'Bell Pepper — Healthy', 'ক্যাপসিকাম — সুস্থ', 'healthy'],
  ['Potato___Early_blight', 'Potato — Early Blight', 'আলু — আর্লি ব্লাইট', 'earlyBlight'],
  ['Potato___Late_blight', 'Potato — Late Blight', 'আলু — লেট ব্লাইট', 'lateBlight'],
  ['Potato___healthy', 'Potato — Healthy', 'আলু — সুস্থ', 'healthy'],
  ['Raspberry___healthy', 'Raspberry — Healthy', 'রাস্পবেরি — সুস্থ', 'healthy'],
  ['Soybean___healthy', 'Soybean — Healthy', 'সয়াবিন — সুস্থ', 'healthy'],
  ['Squash___Powdery_mildew', 'Squash — Powdery Mildew', 'স্কোয়াশ — পাউডারি মিলডিউ', 'powderyMildew'],
  ['Strawberry___Leaf_scorch', 'Strawberry — Leaf Scorch', 'স্ট্রবেরি — লিফ স্কর্চ', 'leafScorch'],
  ['Strawberry___healthy', 'Strawberry — Healthy', 'স্ট্রবেরি — সুস্থ', 'healthy'],
  ['Tomato___Bacterial_spot', 'Tomato — Bacterial Spot', 'টমেটো — ব্যাকটেরিয়াল স্পট', 'bacterialSpot'],
  ['Tomato___Early_blight', 'Tomato — Early Blight', 'টমেটো — আর্লি ব্লাইট', 'earlyBlight'],
  ['Tomato___Late_blight', 'Tomato — Late Blight', 'টমেটো — লেট ব্লাইট', 'lateBlight'],
  ['Tomato___Leaf_Mold', 'Tomato — Leaf Mold', 'টমেটো — পাতার ছাঁচ রোগ', 'leafMold'],
  ['Tomato___Septoria_leaf_spot', 'Tomato — Septoria Leaf Spot', 'টমেটো — সেপ্টোরিয়া পাতার দাগ', 'septoria'],
  ['Tomato___Spider_mites Two-spotted_spider_mite', 'Tomato — Two-Spotted Spider Mite', 'টমেটো — দুই-দাগযুক্ত স্পাইডার মাইট', 'mites'],
  ['Tomato___Target_Spot', 'Tomato — Target Spot', 'টমেটো — টার্গেট স্পট', 'targetSpot'],
  ['Tomato___Tomato_Yellow_Leaf_Curl_Virus', 'Tomato — Tomato Yellow Leaf Curl Virus', 'টমেটো — টমেটো ইয়েলো লিফ কার্ল ভাইরাস', 'tylcv'],
  ['Tomato___Tomato_mosaic_virus', 'Tomato — Tomato Mosaic Virus', 'টমেটো — টমেটো মোজাইক ভাইরাস', 'mosaic'],
  ['Tomato___healthy', 'Tomato — Healthy', 'টমেটো — সুস্থ', 'healthy'],
];

const classByLabel = new Map(HARIMITRA_CLASSES.map((entry) => [entry[0], entry]));

export function getHarimitraDiseaseInfo(modelLabel: string, language: Language): DiseaseInfo {
  const definition = classByLabel.get(modelLabel);
  if (!definition) {
    const displayName = modelLabel.replace(/_+/g, ' ').trim();
    return { modelLabel, displayName, ...PROFILES.healthy[language] };
  }

  const [, englishName, banglaName, profile] = definition;
  return {
    modelLabel,
    displayName: language === 'bn' ? banglaName : englishName,
    ...PROFILES[profile][language],
  };
}
